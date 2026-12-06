import { createPlugin } from "./types.js";

const PATTERN = /^\d\d\d\d-\d\d-\d\dT\d\d:\d\d:\d\d.*Z$/;

export const TEMPORAL_INSTANT_PLUGIN = createPlugin<
  "Temporal.Instant",
  Temporal.Instant,
  string
>({
  id: "Temporal.Instant",
  typePredicate: (v) => v instanceof Temporal.Instant,
  encodedPredicate: (v): v is string =>
    typeof v === "string" && !!PATTERN.exec(v),
  encode: (v) => v.toJSON(),
  decode: (e) => Temporal.Instant.from(e),
});
