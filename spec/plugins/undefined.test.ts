import assert from "node:assert";
import * as t from "node:test";

import { jsonSafe } from "@blaahaj/json";
import { UNDEFINED_PLUGIN } from "../../src/v2/plugins/undefined.js";

void t.suite("undefined plugin", () => {
  const j = jsonSafe({ plugins: [UNDEFINED_PLUGIN] });

  void t.it("keeps undefined (as an object property)", () => {
    const data = { x: true, y: null, z: undefined };
    const text = j.encode(data);
    const out = j.decode(text);
    assert.deepStrictEqual(out, data);
    assert.equal(out.z, undefined);
  });

  void t.it("keeps undefined (as an array item)", () => {
    const data = [null, undefined, false];
    const text = j.encode(data);
    const out = j.decode(text);
    assert.deepStrictEqual(out, data);
    assert.equal(out[1], undefined);
  });
});
