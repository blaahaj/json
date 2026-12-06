import { createPlugin } from "./types.js";

const PATTERN = /^\d\d\d\d-\d\d-\d\d$/;

export const TEMPORAL_PLAIN_DATE_PLUGIN = createPlugin<
  "Temporal.PlainDate",
  Temporal.PlainDate,
  string
>({
  id: "Temporal.PlainDate",
  typePredicate: (v) => v instanceof Temporal.PlainDate,
  encodedPredicate: (v): v is string =>
    typeof v === "string" && !!PATTERN.exec(v),
  encode: (d) => d.toJSON(),
  decode: (e) => Temporal.PlainDate.from(e),
});
