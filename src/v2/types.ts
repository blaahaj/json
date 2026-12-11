// eslint-disable-next-line @typescript-eslint/no-explicit-any
export type JSONReplacer = (this: any, key: string, value: any) => any;

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export type JSONReviver = (this: any, key: string, value: any) => any;

export const MAGIC_KEY = "@blaahaj/json";
export type MAGIC_KEY = typeof MAGIC_KEY;

export type Triple = readonly [MAGIC_KEY, string, unknown];

export const isTriple = (v: unknown): v is Triple =>
  Array.isArray(v) &&
  v.length === 3 &&
  v[0] === MAGIC_KEY &&
  typeof v[1] === "string";
