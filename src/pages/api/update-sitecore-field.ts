import type { NextApiRequest, NextApiResponse } from 'next';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  try {
    if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });

    const { itemId, fieldName, fieldValue, locationData } = req.body;

    if (!itemId || !fieldName) return res.status(400).json({ error: 'Missing parameters' });

    // Step 1: Get token
    const tokenRes = await fetch('https://auth.sitecorecloud.io/oauth/token', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams({
        client_id: process.env.SITECORE_CLIENT_ID!,
        client_secret: process.env.SITECORE_CLIENT_SECRET!,
        audience: 'https://api.sitecorecloud.io',
        grant_type: 'client_credentials',
      }),
    });

    if (!tokenRes.ok) {
      throw new Error(`Token request failed with status ${tokenRes.status}`);
    }

    const tokenData = await tokenRes.json();
    let data;
    if (tokenData?.access_token) {
      // Prepare fields for mutation
      let fieldsToUpdate;
      try {
        fieldsToUpdate = locationData
          ? [
              { name: 'locationInfo', value: JSON.stringify(locationData) },
              { name: 'isFetched', value: '1' },
              { name: 'locationType', value: locationData.locationType || '' },
              { name: 'photoUrl', value: locationData.photoUrl || '' },
              { name: 'coordinates', value: JSON.stringify(locationData.coordinates || {}) },
              { name: 'distance', value: locationData.distance?.toString() || '' },
              { name: 'locationID', value: locationData.locationID || '' },
              { name: 'locationName', value: locationData.locationName || '' },
              { name: 'locationPhone', value: locationData.locationPhone || '' },
              { name: 'locationFax', value: locationData.locationFax || '' },
              { name: 'locationState', value: locationData.locationState || '' },
              { name: 'locationStreet1', value: locationData.locationStreet1 || '' },
              { name: 'locationStreet2', value: locationData.locationStreet2 || '' },
              { name: 'locationSuite', value: locationData.locationSuite || '' },
              { name: 'locationCity', value: locationData.locationCity || '' },
              { name: 'locationZip', value: locationData.locationZip || '' },
              { name: 'locationUrl', value: locationData.locationUrl || '' },
              {
                name: 'usesMyBSWHealth',
                value:
                  locationData.usesMyBSWHealth === true
                    ? '1'
                    : locationData.usesMyBSWHealth === false
                    ? '0'
                    : '',
              },
              { name: 'allowWalkIns', value: locationData.allowWalkIns === true ? '1' : '0' },
              { name: 'openNowMessage', value: locationData.openNowMessage || '' },
              { name: 'officeHourDescription', value: locationData.officeHourDescription || '' },
              { name: 'openNow', value: locationData.openNow === true ? '1' : '0' },
              {
                name: 'openBefore8',
                value:
                  locationData.openBefore8 === true
                    ? '1'
                    : locationData.openBefore8 === false
                    ? '0'
                    : '',
              },
              {
                name: 'openAfter5',
                value:
                  locationData.openAfter5 === true
                    ? '1'
                    : locationData.openAfter5 === false
                    ? '0'
                    : '',
              },
              {
                name: 'openWeekends',
                value:
                  locationData.openWeekends === true
                    ? '1'
                    : locationData.openWeekends === false
                    ? '0'
                    : '',
              },
              { name: 'isOpen24Hours', value: locationData.isOpen24Hours === true ? '1' : '0' },
              {
                name: 'hasExtendedHours',
                value: locationData.hasExtendedHours === true ? '1' : '0',
              },
              { name: 'perks', value: locationData.perks || '' },
              { name: 'specialties', value: locationData.specialties || '' },
              { name: 'isACOAffiliated', value: locationData.isACOAffiliated === true ? '1' : '0' },
              { name: 'isPrimaryCare', value: locationData.isPrimaryCare === true ? '1' : '0' },
              { name: 'isSpecialtyCare', value: locationData.isSpecialtyCare === true ? '1' : '0' },
              {
                name: 'isOnlineScheduleAvailable',
                value:
                  locationData.isOnlineScheduleAvailable === true
                    ? '1'
                    : locationData.isOnlineScheduleAvailable === false
                    ? '0'
                    : '',
              },
              {
                name: 'acceptingNewPatients',
                value: locationData.acceptingNewPatients === true ? '1' : '0',
              },
              {
                name: 'isExternalScheduleAvailable',
                value: locationData.isExternalScheduleAvailable === true ? '1' : '0',
              },
            ]
          : [{ name: fieldName, value: fieldValue }];
      } catch (fieldError) {
        console.error('Error preparing fields:', fieldError);
        return res.status(500).json({ error: 'Failed to prepare fields for update' });
      }

      // Step 2: Run mutation
      const response = await fetch(process.env.SITECORE_GRAPHQL_ENDPOINT!, {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${tokenData?.access_token}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          query: `
          mutation($input: UpdateItemInput!) {
            updateItem(input: $input) {
              item {
                itemId
                name
              }
            }
          }
        `,
          variables: {
            input: {
              database: 'master',
              itemId,
              language: 'en',
              fields: fieldsToUpdate,
            },
          },
        }),
      });

      const text = await response.text();

      if (!response.ok) {
        console.error('GraphQL request failed:', text);
        return res.status(response.status).json({ error: text });
      }

      try {
        data = JSON.parse(text);
      } catch (err) {
        console.error('Non-JSON response:', text);
        return res.status(500).json({ error: 'Sitecore returned non-JSON data' });
      }
    }

    if (data.errors) {
      console.error('GraphQL errors:', data);
      return res.status(500).json({ error: data.errors });
    }

    return res.status(200).json({ success: true, data });
  } catch (error: unknown) {
    if (error instanceof Error) {
      console.error('Error:', error.message);
      return res.status(500).json({ error: error.message });
    }
    console.error('Error:', error);
    return res.status(500).json({ error: String(error) });
  }
}
