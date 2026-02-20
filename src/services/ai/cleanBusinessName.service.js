import OpenAI from "openai";

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

export async function cleanBusinessName(rawName) {
  try {
    const prompt = `
You are an SEO expert.

Clean the following business name:
- Remove marketing words (Best, Top, Luxury, etc.)
- Remove extra keywords separated by | or /
- Keep only the main brand name
- Make it professional
- Maximum 60 characters
- Do not add extra text
- Return only the cleaned name

Business Name:
"${rawName}"
`;

    const response = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [
        { role: "system", content: "You clean business names for SEO." },
        { role: "user", content: prompt },
      ],
      temperature: 0.3,
    });

    const cleaned = response.choices[0].message.content.trim();

    return cleaned.substring(0, 60);
  } catch (error) {
    // console.error("AI cleaning failed:", error.message);
    console.error(".:AI cleaning failed:.");

    // fallback simple trim
    // return rawName.split("|")[0].split("/")[0].substring(0, 60).trim();

    // fallback smart cleaner
    let name = rawName;

    // 1. Take only first segment before | or /
    name = name.split("|")[0].split("/")[0];

    // 2. Remove text inside parentheses
    name = name.replace(/\(.*?\)/g, "");

    // 3. Remove marketing words
    name = name.replace(
      /\b(best|top|luxury|premium|official|no\.?1|ac|room|in)\b/gi, "");

    // 4. Remove special characters (keep letters, numbers & space)
    name = name.replace(/[^a-zA-Z0-9 ]/g, "");

    // 5. Replace multiple spaces with single space
    name = name.replace(/\s+/g, " ").trim();

    // 6. Capitalize properly (Professional format)
    name = name
      .toLowerCase()
      .replace(/\b\w/g, char => char.toUpperCase());

    // 7. Limit to 30 characters
    name = name.slice(0, 30).trim();

    return name;

  }
}

