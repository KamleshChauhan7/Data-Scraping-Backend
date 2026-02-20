import axios from "axios";
import dotenv from "dotenv";

dotenv.config();

const GOOGLE_API_KEY = process.env.GOOGLE_API_KEY;

export const getGooglePlaces = async (req, res) => {
  const { query } = req.body;
  if (!query) return res.status(400).json({ error: "Query is required" });

  try {
    const searchURL = `https://maps.googleapis.com/maps/api/place/textsearch/json`;

    let allPlaces = [];
    let nextPageToken = null;

    do {
      const searchResponse = await axios.get(searchURL, {
        params: {
          query,
          key: GOOGLE_API_KEY,
          pagetoken: nextPageToken
        },
      });

      const places = searchResponse.data.results || [];
      allPlaces = allPlaces.concat(places);
      nextPageToken = searchResponse.data.next_page_token;

      if (nextPageToken) await new Promise(r => setTimeout(r, 2000));
    } while (nextPageToken);

    if (!allPlaces.length) {
      return res.status(404).json({ message: "No results found" });
    }

    const results = [];
    for (const place of allPlaces) {
      const detailsURL = `https://maps.googleapis.com/maps/api/place/details/json`;
      const detailsResponse = await axios.get(detailsURL, {
        params: {
          place_id: place.place_id,
          key: GOOGLE_API_KEY,
          fields: "name,formatted_address,international_phone_number,geometry,website,opening_hours,photos,types,business_status",
        },
      });

      const d = detailsResponse.data.result;

      // Skip if no phone number
      if (!d.international_phone_number) continue;

      const photos = (d.photos || []).map(p => 
        `https://maps.googleapis.com/maps/api/place/photo?maxwidth=400&photoreference=${p.photo_reference}&key=${GOOGLE_API_KEY}`
      );

      const featuredImage = photos[0] || "";

      results.push({
        name: d.name,
        address: d.formatted_address,
        phone: d.international_phone_number,
        website: d.website || "",
        latitude: d.geometry?.location?.lat,
        longitude: d.geometry?.location?.lng,
        openingHours: d.opening_hours?.weekday_text?.join(", ") || "",
        categories: d.types?.join(", ") || "",
        businessStatus: d.business_status || "OPERATIONAL",
        placeId: place.place_id,
        googleMapsURL: `https://www.google.com/maps/place/?q=place_id:${place.place_id}`,
        featuredImage,
        photos: photos.join(", "),   
      });
    }

    return res.json({ count: results.length, results });

  } catch (error) {
    console.error("Google Places API Error:", error.response?.data || error.message);
    return res.status(500).json({
      error: "Google API request failed",
      details: error.response?.data?.error_message || error.message,
    });
  }
};

// export default getGooglePlaces;
