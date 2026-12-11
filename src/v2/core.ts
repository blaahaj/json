import { ROUND_TRIP_PLUGIN, type JSONPlugin } from "./plugins/index.js";
import { isTriple, MAGIC_KEY } from "./types.js";

export class MissingPluginError extends Error {
  constructor(public readonly pluginId: string) {
    super(`Deserialisation failed due to missing plugin '${pluginId}'`);
  }
}

export class BadEncodingError extends Error {
  constructor(
    public readonly pluginId: string,
    public readonly encodedValue: unknown,
  ) {
    super(
      `Deserialisation failed because the encoded value for plugin '${pluginId}' is invalid`,
    );
  }
}

export const jsonSafe = (opts: {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  plugins: readonly JSONPlugin<string, any, any>[];
  // cleanMePredicate?: (x: unknown) => boolean;
}) => {
  const plugins = [
    ROUND_TRIP_PLUGIN as JSONPlugin<string, unknown, unknown>,
    ...opts.plugins,
  ];

  const encode = (v: unknown): unknown => {
    const plugin = plugins.find((p) => p.typePredicate(v));
    if (plugin) return [MAGIC_KEY, plugin.id, encode(plugin.encode(v))];

    if (Array.isArray(v)) return v.map(encode);

    if (v !== null && typeof v === "object")
      return Object.entries(v).reduce(
        (acc, [ek, ev]) => {
          acc[ek] = encode(ev);
          return acc;
        },
        {} as Record<string, unknown>,
      );
    return v;
  };

  const decode = (v: unknown): unknown => {
    if (isTriple(v)) {
      const [_, pluginId, encoded] = v;
      const plugin = plugins.find((p) => p.id === pluginId);
      if (!plugin) throw new MissingPluginError(pluginId);

      if (!plugin.encodedPredicate(encoded))
        throw new BadEncodingError(plugin.id, encoded);

      return plugin.decode(decode(encoded));
    }

    if (Array.isArray(v)) return v.map(decode);

    if (v !== null && typeof v === "object")
      return Object.entries(v).reduce(
        (acc, [ek, ev]) => {
          acc[ek] = decode(ev);
          return acc;
        },
        {} as Record<string, unknown>,
      );

    return v;
  };

  return { encode, decode };
};

export const jsonWithPlugins = (opts: {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  plugins: readonly JSONPlugin<string, any, any>[];
}): Pick<typeof JSON, "parse" | "stringify"> => ({
  stringify: (value, replacer, space) =>
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    JSON.stringify(jsonSafe(opts).encode(value), replacer as any, space),

  parse: (text, reviver) => jsonSafe(opts).decode(JSON.parse(text, reviver)),
});
