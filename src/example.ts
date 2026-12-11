import { jsonWithPlugins, MAP_PLUGIN, SET_PLUGIN } from "@blaahaj/json";

const data = {
  x: true,
  y: false,
  z: null,
  a: ["foo", 7],
  feet: new Map([
    ["cat", 4],
    ["snail", 1],
    ["meter", 3.28],
  ]),
  favouriteThings: new Set([
    "raindrops on roses",
    "whiskers on kittens",
    "bright copper kettles",
    "warm woolen mittens",
    "brown paper packages tied up with strings",
  ]),
};

const text = jsonWithPlugins({ plugins: [SET_PLUGIN, MAP_PLUGIN] }).stringify(
  data,
  null,
  2,
);
console.log(`The data serialises to:\n${text}`);

const back = jsonWithPlugins({ plugins: [SET_PLUGIN, MAP_PLUGIN] }).parse(text);
console.log(`Map test: A cat has ${back.feet.get("cat")} feet`);
console.log(
  `Set test: "Bright copper kettles" ${
    back.favouriteThings.has("bright copper kettles") ? "are" : "are not"
  } one of my favourite things`,
);
