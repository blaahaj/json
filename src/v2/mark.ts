// import { MAGIC_KEY, type Triple } from "./types.js";

import type { Triple } from "./types.js";

const IS_ENCODED = Symbol("isEncoded");
// const IS_DECODED = Symbol("isDecoded");

export type EncodedTriple<T extends Triple = Triple> = T & {
  [IS_ENCODED]: true;
};

// export type DecodedTriple<T extends Triple = Triple> = T & {
//   [IS_DECODED]: true;
// };

export const isEncodedTriple = (v: Triple): v is EncodedTriple =>
  (v as EncodedTriple)[IS_ENCODED] == true;

export const markAsEncoded = <T extends Triple>(v: T): EncodedTriple<T> => {
  (v as EncodedTriple<T>)[IS_ENCODED] = true;
  return v as EncodedTriple<T>;
};
