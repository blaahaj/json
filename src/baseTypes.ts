export type JSONValue = JSONScalar | JSONArray | JSONObject | null;
export type JSONScalar = string | number | boolean;
export type JSONArray = JSONValue[];
export type JSONObject = { [name: string]: JSONValue };

export type ReadonlyJSONValue =
  ReadonlyJSONScalar | ReadonlyJSONArray | ReadonlyJSONObject | null;
export type ReadonlyJSONScalar = string | number | boolean;
export type ReadonlyJSONArray = readonly ReadonlyJSONValue[];
export type ReadonlyJSONObject = { readonly [name: string]: ReadonlyJSONValue };
