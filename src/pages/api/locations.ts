import type { NextApiRequest, NextApiResponse } from 'next';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'GET') {
    return res.status(405).json({ message: 'Method not allowed' });
  }

  try {
    const { keyword, pageNumber, perPage, lob, sortSeed, overrideRules } = req.query;

    const url = new URL(process.env.NEXT_PUBLIC_PLACES_API_URL || '');
    if (keyword) url.searchParams.append('keyword', keyword as string);
    if (pageNumber) url.searchParams.append('pageNumber', pageNumber as string);
    if (perPage) url.searchParams.append('perPage', perPage as string);
    if (lob) url.searchParams.append('lob', lob as string);
    if (sortSeed) url.searchParams.append('sortSeed', sortSeed as string);
    if (overrideRules) url.searchParams.append('overrideRules', overrideRules as string);

    const response = await fetch(url.toString(), {
      method: 'GET',
      headers: {
        accept: 'text/plain',
        'x-bsw-clientid': 'BSWHealth.com',
      },
    });

    if (!response.ok) {
      return res.status(response.status).json({
        message: `API error: ${response.statusText}`,
      });
    }

    const data = await response.json();
    return res.status(200).json(data);
  } catch (error) {
    console.error('Error fetching locations:', error);
    return res.status(500).json({
      message: 'Internal server error',
      error: error instanceof Error ? error.message : 'Unknown error',
    });
  }
}
