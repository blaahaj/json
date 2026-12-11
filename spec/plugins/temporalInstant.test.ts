import assert from "node:assert";
import * as t from "node:test";

import { jsonWithPlugins } from "@blaahaj/json";
import {} from "../../src/v2/plugins/map.js";
import { TEMPORAL_INSTANT_PLUGIN } from "../../src/v2/index.js";

void t.suite("Temporal.Instant plugin", () => {
  void t.it("handles an instant", () => {
    const t = "2026-12-10T08:11:55.007Z";
    const data = [Temporal.Instant.from(t)];
    const text = jsonWithPlugins({
      plugins: [TEMPORAL_INSTANT_PLUGIN],
    }).stringify(data);
    const out = jsonWithPlugins({ plugins: [TEMPORAL_INSTANT_PLUGIN] }).parse(
      text,
    );
    assert(Array.isArray(out));
    assert(out[0] instanceof Temporal.Instant);
    assert.equal(out[0].toJSON(), t);
  });
});
