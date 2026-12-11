export const isJsonValue = (t: unknown) =>
  t === null ||
  t === undefined ||
  typeof t === "boolean" ||
  typeof t === "string" ||
  (typeof t === "number" && isFinite(t) && !isNaN(t)) ||
  (Array.isArray(t) && t.every(isJsonValue)) ||
  (typeof t === "object" && Object.values(t).every(isJsonValue));
