# @blaahaj/json

Types and proto-safe parsing for JSON.

## Types

Type `JSONValue` represents all values which can be mapped to/from JSON.

Type `JSONScalar` represents the scalar types in JSON: string, number, boolean.

Types `JSONObject` and `JSONArray` represent the aggregate types in JSON. These are _not_ marked as `readonly`.

The `readonly` equivalents are `ReadonlyJSONValue`, `ReadonlyJSONArray`, and `ReadonlyJSONObject`.

## Proto-safe parsing

Function `protoSafeParse` behaves exactly like `JSON.parse`, except that if it
ever sees the name (i.e. object key) `"__proto__"`, then it will throw
a `JSONProtoParsingError`.

## Encoding & Decoding plugins

Via the use of plugins, values which can't normally be represented in JSON, can be made to do so.

For example:

```typescript
import { jsonWithPlugins, SET_PLUGIN } from "@blaahaj/json";

const j = jsonWithPlugins({ plugins: [SET_PLUGIN] });

const data = new Set(["cat", "dog"]);
const str = j.stringify(data);
const out = j.parse(str);
console.log(String(out.has("dog")));
console.log(String(out.has("fish")));
```

`jsonWithPlugins({ plugins: [...] })` accepts a list of plugins, and returns an object which provides the same `.stringify` and `.parse` interface as the normal `JSON` object. The order of the plugins in the list does not matter.

Behind the scenes, `jsonWithPlugins` uses `jsonSafe`, which you can also use directly:

```typescript
import { jsonSafe, SET_PLUGIN } from "@blaahaj/json";

const j = jsonSafe({ plugins: [SET_PLUGIN] });

// This object cannot be represented as JSON...
const data = new Set(["cat", "dog"]);

// ...but this one can
const encoded = j.encode(data);
```

Use `.encode` to take non-JSON-safe data and make it JSON-safe; use `.decode` to reverse that.

The following plugins are provided:

- `UNDEFINED_PLUGIN` (for not discarding `undefined`)
- `DATE_PLUGIN` (for `Date` objects)
- `MAP_PLUGIN` (for `Map` objects)
- `SET_PLUGIN` (for `Set` objects)
- `TEMPORAL_INSTANT_PLUGIN` (for `Temporal.Instant` objects)
- `TEMPORAL_PLAIN_DATE_PLUGIN` (for `Temporal.PlainDate` objects)

You can also create your own plugins; see `createPlugin` for how.
