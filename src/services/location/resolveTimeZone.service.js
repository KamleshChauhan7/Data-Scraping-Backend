import axios from "axios";
import TimeZone from "../../models/TimeZone.js";

export async function resolveTimeZone(lat, lng, transaction) {
  lat = Number(lat);
  lng = Number(lng);

  if (Number.isNaN(lat) || Number.isNaN(lng)) {
    throw new Error("Invalid latitude/longitude");
  }

  let tzName;

  try {
    const timestamp = Math.floor(Date.now() / 1000);

    const response = await axios.get(
      "https://maps.googleapis.com/maps/api/timezone/json",
      {
        params: {
          location: `${lat},${lng}`,
          timestamp,
          key: process.env.GOOGLE_MAPS_API_KEY,
        },
        timeout: 5000,
      }
    );

    if (response.data.status === "OK") {
      tzName = response.data.timeZoneId;
    }
  } catch (error) {
    // Ignore API error and fallback
  }

  // Fallback if Google fails
  if (!tzName) {
    tzName = "Asia/Kolkata";
  }

  const [timezone] = await TimeZone.findOrCreate({
    where: { time_zone_name: tzName },
    defaults: { time_zone_name: tzName },
    transaction,
  });

  return timezone.timezone_id;
}
