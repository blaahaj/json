import { createPlugin } from "./types.js";

export const MAP_PLUGIN = createPlugin<
  "Map",
  Map<string, unknown>,
  [string, unknown][]
>({
  id: "Map",
  typePredicate: (v) => v instanceof Map,
  encodedPredicate: (v): v is [string, unknown][] =>
    Array.isArray(v) &&
    v.every(
      (item) =>
        Array.isArray(item) && item.length === 2 && typeof item[0] === "string",
    ),
  encode: (m) => [...m.entries()],
  decode: (e) => new Map(e),
});
