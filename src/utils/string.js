import slugify from "slugify";

export function normalizeName(name) {
  if (!name || typeof name !== "string") return "";
  return name
    .replace(/\s+/g, " ")
    .trim()
    .replace(/^\w/, c => c.toUpperCase());
}

export function makeSlug(value) {
  if (!value || typeof value !== "string") return "";

  return slugify(value.trim(), {
    lower: true,
    strict: true,
    trim: true,
  });
}
