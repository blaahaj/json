import assert from "node:assert";
import * as t from "node:test";

import { jsonSafe } from "@blaahaj/json";
import { SET_PLUGIN } from "../../src/v2/plugins/set.js";

void t.suite("set plugin", () => {
  const j = jsonSafe({ plugins: [SET_PLUGIN] });

  void t.it("handles a set of strings", () => {
    const data = new Set(["a", "b", "c"]);
    const text = j.encode(data);
    const out = j.decode(text);
    assert.deepStrictEqual(out, data);
    assert(out instanceof Set);
  });

  void t.it("handles a set of mixed things", () => {
    const data = new Set(["a", 8, true]);
    const text = j.encode(data);
    const out = j.decode(text);
    assert.deepStrictEqual(out, data);
    assert(out instanceof Set);
  });
});
