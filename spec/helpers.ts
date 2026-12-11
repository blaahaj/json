import assert from "node:assert";
import * as t from "node:test";
import { jsonSafe, type JSONPlugin } from "../src/v2/index.js";

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export type PLUGINS = readonly JSONPlugin<string, any, any>[];

export const itShouldNotChange = ({
  data,
  plugins,
}: {
  data: unknown;
  plugins: PLUGINS;
}) => {
  void t.it(JSON.stringify(data), () => {
    const encoded = jsonSafe({ plugins }).encode(data);
    assert.deepStrictEqual(encoded, data);
  });
};

export const itShouldRoundTrip = ({
  decoded,
  encoded,
  plugins,
}: {
  decoded: unknown;
  encoded: unknown;
  plugins: PLUGINS;
}) => {
  void t.it(`encodes ${JSON.stringify(decoded)}`, () => {
    assert.deepStrictEqual(jsonSafe({ plugins }).encode(decoded), encoded);
  });

  void t.it(`decodes ${JSON.stringify(encoded)}`, () => {
    assert.deepStrictEqual(jsonSafe({ plugins }).decode(encoded), decoded);
  });
};
