import { isTriple, type Triple } from "../types.js";
import { createPlugin } from "./types.js";

type EncodedTriple = [null, ...Triple];

export const ROUND_TRIP_PLUGIN = createPlugin<
  "RoundTrip",
  Triple,
  EncodedTriple
>({
  id: "RoundTrip",
  typePredicate: isTriple,
  encodedPredicate: (v): v is EncodedTriple =>
    Array.isArray(v) && v.length === 4 && v[0] === null && isTriple(v.slice(1)),
  encode: (v) => [null, ...v],
  decode: (e) => {
    const [_, ...out] = e;
    return out;
  },
});
