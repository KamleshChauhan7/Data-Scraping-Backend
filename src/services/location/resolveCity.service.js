import axios from "axios";

import { makeSlug } from "../../utils/string.js";

export async function resolveCity(placeId) {
  if (!placeId) return null;

  try {
    const response = await axios.get(
      "https://maps.googleapis.com/maps/api/geocode/json",
      {
        params: {
          place_id: placeId,
          key: process.env.GOOGLE_MAPS_API_KEY,
        },
      }
    );

    const result = response.data.results?.[0];
    if (!result) return null;

    const { address_components, geometry } = result;

    const country = address_components.find(c =>
      c.types.includes("country")
    );

    const state = address_components.find(c =>
      c.types.includes("administrative_area_level_1")
    );

    const city =
      address_components.find(c => c.types.includes("locality")) ||
      address_components.find(c => c.types.includes("administrative_area_level_2")) ||
      address_components.find(c => c.types.includes("postal_town"));

    const pincode = address_components.find(c =>
      c.types.includes("postal_code")
    );

    const state_slug = makeSlug(state.short_name);

    return {
      country: country?.long_name || null,
      state: state?.long_name || null,
      state_short:state.short_name || null,
      state_slug,
      city: city?.long_name || null,
      pincode: pincode?.long_name || null,
      latitude: geometry?.location?.lat || null,
      longitude: geometry?.location?.lng || null,
    };

  } catch (error) {
    console.error("Error fetching location from placeId:", error.message);
    return null;
  }
}
