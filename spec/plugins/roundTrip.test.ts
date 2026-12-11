// import assert from "node:assert";
// import * as t from "node:test";

// import { jsonSafe } from "@blaahaj/json";
// import { SET_PLUGIN } from "../../src/v2/plugins/set.js";

// void t.suite("roundTrip plugin", () => {
//   const j = jsonSafe({ plugins: [SET_PLUGIN] });

//   const data1 = [
//     "@blaahaj/json",
//     "roundTrip",
//     ["@blaahaj/json", "RoundTrip", "x"],
//   ];

//   const data2 = [
//     "@blaahaj/json",
//     "roundTrip",
//     [
//       null,
//       "@blaahaj/json",
//       "roundTrip",
//       ["@blaahaj/json", "roundTrip", [null, "@blaahaj/json", "roundTrip", "x"]],
//     ],
//   ];

//   void t.it("works on normal data", () => {
//     const data = [true, false, null, { x: 7 }, ["a", "b", "c"]];
//     const encoded = j.encode(data);
//     assert.deepStrictEqual(j.decode(encoded), data);
//   });

//   void t.it("works on data containing something to be encoded", () => {
//     const data = [true, false, null, { x: new Set([7, 8]) }, ["a", "b", "c"]];
//     const str = j.stringify(data);
//     const back = j.parse(str);
//     assert.deepStrictEqual(back, data);
//   });

//   void t.it("can double-encode and back again", () => {
//     const data = [true, false, null, { x: new Set([7, 8]) }, ["a", "b", "c"]];
//     const dataEnc = JSON.parse(j.stringify(data));
//     const str = j.stringify(dataEnc);
//     const backDec = JSON.stringify(j.parse(str));
//     const back = j.parse(backDec);
//     assert.deepStrictEqual(back, data);
//   });

//   void t.it("correctly encodes triples", () => {
//     const str = j.stringify(data1);
//     const out = JSON.parse(str);
//     assert.deepStrictEqual(out, data2);
//   });

//   void t.it("roundTrips triples (part 1)", () => {
//     const str = j.stringify(data1);
//     const out = j.parse(str);
//     assert.deepStrictEqual(out, data1);
//   });

//   void t.it("roundTrips triples (part 2)", () => {
//     const str = j.stringify(data2);
//     const out = j.parse(str);
//     assert.deepStrictEqual(out, data2);
//   });
// });
