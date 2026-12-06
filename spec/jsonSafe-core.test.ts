import * as t from "node:test";
import { MAGIC_KEY } from "../src/v2/types.js";
import { itShouldNotChange, itShouldRoundTrip } from "./helpers.js";
import {
  BadEncodingError,
  jsonWithPlugins,
  MAP_PLUGIN,
  MissingPluginError,
  SET_PLUGIN,
} from "../src/v2/index.js";
import { throws } from "node:assert";

void t.suite("jsonSafe core / RoundTrip plugin", () => {
  void t.describe("when nothing requires encoding", () => {
    itShouldNotChange({ data: [1, 2, 3], plugins: [] });
    itShouldNotChange({ data: { x: 1, y: true, z: [false] }, plugins: [] });
  });

  void t.describe("when something requires encoding / decoding", () => {
    itShouldRoundTrip({
      decoded: [true, new Set([4, 5, "6"]), "ok"],
      encoded: [true, [MAGIC_KEY, "Set", [4, 5, "6"]], "ok"],
      plugins: [SET_PLUGIN],
    });
  });

  itShouldRoundTrip({
    decoded: [MAGIC_KEY, "foo", 7],
    encoded: [MAGIC_KEY, "RoundTrip", [null, MAGIC_KEY, "foo", 7]],
    plugins: [],
  });

  void t.it("throws if the decoder is missing", () => {
    const encoded = jsonWithPlugins({ plugins: [SET_PLUGIN] }).stringify(
      new Set([1, 2, 3]),
    );
    throws(
      () => jsonWithPlugins({ plugins: [MAP_PLUGIN] }).parse(encoded),
      MissingPluginError,
    );
  });

  void t.it("throws if the decoder doesn't recognise the data", () => {
    throws(
      () =>
        jsonWithPlugins({ plugins: [SET_PLUGIN] }).parse(
          JSON.stringify([MAGIC_KEY, "Set", true]),
        ),
      BadEncodingError,
    );
  });
});
