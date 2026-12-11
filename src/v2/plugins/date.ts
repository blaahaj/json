import { createPlugin } from "./types.js";

const PATTERN = /^\d\d\d\d-\d\d-\d\dT\d\d:\d\d:\d\d.*Z$/;

export const DATE_PLUGIN = createPlugin<"Date", Date, string>({
  id: "Date",
  typePredicate: (v): v is Date => v instanceof Date,
  encodedPredicate: (e): e is string =>
    typeof e === "string" && !!PATTERN.exec(e),
  encode: (d) => d.toISOString(),
  decode: (e) => new Date(e),
});
