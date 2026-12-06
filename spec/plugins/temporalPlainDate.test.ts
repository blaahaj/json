import assert from "node:assert";
import * as t from "node:test";

import { jsonWithPlugins } from "@blaahaj/json";
import {} from "../../src/v2/plugins/map.js";
import { TEMPORAL_PLAIN_DATE_PLUGIN } from "../../src/v2/index.js";

void t.suite("Temporal.PlainDate plugin", () => {
  void t.it("handles an instant", () => {
    const t = "2026-12-10";
    const data = [Temporal.PlainDate.from(t)];
    const text = jsonWithPlugins({
      plugins: [TEMPORAL_PLAIN_DATE_PLUGIN],
    }).stringify(data);
    const out = jsonWithPlugins({
      plugins: [TEMPORAL_PLAIN_DATE_PLUGIN],
    }).parse(text);
    assert(Array.isArray(out));
    assert(out[0] instanceof Temporal.PlainDate);
    assert.equal(out[0].toJSON(), t);
  });
});
