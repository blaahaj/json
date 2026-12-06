import { createPlugin } from "./types.js";

export const SET_PLUGIN = createPlugin<"Set", Set<unknown>, unknown[]>({
  id: "Set",
  typePredicate: (v) => v instanceof Set,
  encodedPredicate: (v) => Array.isArray(v),
  encode: (s) => [...s],
  decode: (e) => new Set(e),
});
