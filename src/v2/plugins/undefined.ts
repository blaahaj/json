import { createPlugin } from "./types.js";

export const UNDEFINED_PLUGIN = createPlugin<"undefined", undefined, 0>({
  id: "undefined",
  typePredicate: (v) => v === undefined,
  encodedPredicate: (v): v is 0 => v === 0,
  encode: () => 0,
  decode: () => undefined,
});
