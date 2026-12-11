import assert from "node:assert";
import * as t from "node:test";

import { jsonSafe } from "@blaahaj/json";
import { MAP_PLUGIN } from "../../src/v2/plugins/map.js";

void t.suite("map plugin", () => {
  const withPlugin = jsonSafe({ plugins: [MAP_PLUGIN] });
  const withoutPlugin = jsonSafe({ plugins: [] });

  void t.it("handles a map", () => {
    const data = new Map([
      ["a", 1],
      ["b", 2],
    ]);
    const t = JSON.stringify(withPlugin.encode(data));
    const out = withPlugin.decode(JSON.parse(t));
    assert(out instanceof Map);
    assert.equal(out.get("a"), 1);
    assert.equal(out.get("b"), 2);
  });

  void t.it("handles an empty map", () => {
    const data = new Map();
    const t = JSON.stringify(withPlugin.encode(data));
    const out = withPlugin.decode(JSON.parse(t));
    assert(out instanceof Map);
    assert.equal(out.size, 0);
  });

  void t.it("handles a map of maps", () => {
    const data = new Map([["a", new Map()]]);
    const t = JSON.stringify(withPlugin.encode(data));
    const out = withPlugin.decode(JSON.parse(t));
    assert(out instanceof Map);
    assert(out.get("a") instanceof Map);
  });

  void t.it("needs the plugin", () => {
    const data = new Map([["x", "y"]]);
    const t = JSON.stringify(withoutPlugin.encode(data));
    const out = withoutPlugin.decode(JSON.parse(t));
    assert(!(out instanceof Map));
  });
});
