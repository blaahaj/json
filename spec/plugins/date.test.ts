import assert from "node:assert";
import * as t from "node:test";

import { jsonSafe } from "@blaahaj/json";
import { DATE_PLUGIN } from "../../src/v2/plugins/date.js";
import { itShouldRoundTrip, type PLUGINS } from "../helpers.js";
import { MAGIC_KEY } from "../../src/v2/types.js";

void t.suite("date plugin", () => {
  itShouldRoundTrip({
    decoded: new Date(1796890315000),
    encoded: [MAGIC_KEY, "Date", "2026-12-10T08:11:55.000Z"],
    plugins: [DATE_PLUGIN] satisfies PLUGINS,
  });

  void t.it("needs the plugin", () => {
    const data = new Date(1796890315000); // 2026-12-10T08:11:55.000Z
    const t = JSON.stringify(jsonSafe({ plugins: [] }).encode(data));
    const out = jsonSafe({ plugins: [] }).decode(JSON.parse(t));
    assert(!(out instanceof Date));
  });
});
