import type { NextApiRequest, NextApiResponse } from 'next';

// GraphQL query to fetch children items with Key and Phrase fields
const MULTI_SELECT_OPTIONS_QUERY = `query TopicList($contextItem: String!, $language: String!) {
  item(path: $contextItem, language: $language) {
    children {
      results {
        Value: field(name: "Phrase") {
          jsonValue
        }
        Label: field(name: "Key") {
          jsonValue
        }
      }
    }
  }
}`;

interface ChildItem {
  Value: {
    jsonValue: string | { value: string };
  };
  Label: {
    jsonValue: string | { value: string };
  };
}

// interface MultiSelectOptionsResponse {
//   item: {
//     children: {
//       results: ChildItem[];
//     };
//   };
// }

interface XMCFormOption {
  value: string;
  label: string;
}

/**
 * Helper function to extract field value from Sitecore field
 */
const extractFieldValue = (field: { jsonValue: string | { value: string } } | null): string => {
  if (!field) return '';

  const jsonValue = field.jsonValue;

  if (typeof jsonValue === 'string') {
    return jsonValue;
  }

  if (typeof jsonValue === 'object' && jsonValue !== null) {
    return jsonValue.value || '';
  }

  return '';
};

/**
 * API endpoint to fetch multi-select options from Sitecore Experience Edge
 * for use in XM Cloud Forms custom fields
 *
 * Query parameters:
 * - contextItem: Item ID or path (required)
 * - language: Language code (optional, default: "en")
 *
 * Example:
 * /api/getMultiSelectOptions?contextItem={Item-ID}&language=en
 */
export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse<XMCFormOption[] | { error: string; details?: string }>
) {
  // Handle CORS preflight
  if (req.method === 'OPTIONS') {
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'GET, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
    return res.status(200).end();
  }

  // Only allow GET requests
  if (req.method !== 'GET') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  // Extract query parameters
  const { contextItem, language = 'en' } = req.query;

  // Validate required parameter
  if (!contextItem || typeof contextItem !== 'string') {
    return res.status(400).json({ error: 'Missing or invalid required parameter: contextItem' });
  }

  // Get API configuration from environment variables
  const apiKey =
    process.env.SITECORE_API_KEY ||
    process.env.SITECORE_LIVE_APIKEY ||
    '18f56e2e6600418a86ed2b85b3dbe90c';
  const graphqlEndpoint =
    process.env.SITECORE_EDGE_URL ||
    'https://xmc-baylorscott6e7c-bswhealth3377-dev0c97.sitecorecloud.io/sitecore/api/graph/edge';

  try {
    // Call GraphQL API using simple fetch
    const response = await fetch(graphqlEndpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        sc_apikey: apiKey,
      },
      body: JSON.stringify({
        query: MULTI_SELECT_OPTIONS_QUERY,
        variables: {
          contextItem,
          language: language as string,
        },
      }),
    });

    if (!response.ok) {
      throw new Error(`GraphQL request failed: ${response.status} ${response.statusText}`);
    }

    const data = await response.json();

    // Check for GraphQL errors
    if (data.errors) {
      console.error('GraphQL Errors:', data.errors);
      throw new Error(`GraphQL errors: ${JSON.stringify(data.errors)}`);
    }

    // Check if response contains valid data
    if (!data?.data?.item?.children?.results) {
      return res.status(404).json({ error: 'No data found for the specified item' });
    }

    // Transform the response to XMC Form format
    const formOptions: XMCFormOption[] = data.data.item.children.results
      .map((item: ChildItem) => {
        const value = extractFieldValue(item.Value);
        const label = extractFieldValue(item.Label);

        // Only include items that have both value and label
        if (!value || !label) {
          return null;
        }

        return {
          value: value,
          label: label,
        };
      })
      .filter((option: XMCFormOption | null): option is XMCFormOption => option !== null);

    // Set CORS and cache headers
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'GET');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
    res.setHeader('Content-Type', 'application/json');
    res.setHeader('Cache-Control', 'public, s-maxage=300, stale-while-revalidate=600');

    // Return formatted data
    return res.status(200).json(formOptions);
  } catch (error) {
    console.error('Error fetching multi-select options:', error);
    console.error('Context Item:', contextItem);
    console.error('Language:', language);
    console.error('GraphQL Endpoint:', graphqlEndpoint);

    return res.status(500).json({
      error: 'Failed to fetch data from Sitecore',
      details: error instanceof Error ? error.message : 'Unknown error',
    });
  }
}
