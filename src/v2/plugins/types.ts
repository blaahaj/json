/**
 * A `JSONPlugin` represents the ability to encode
 * values of non-JSON-safe type `T`
 * into some JSON-safe representation `E`.
 */
export type JSONPlugin<K extends string, T, E> = {
  /**
   * The `id` must be unique and stable for each plugin
   */
  readonly id: K;

  /**
   * The `typePredicate` is used when encoding / stringifying.
   * It should return `true` if this plugin should handle the given value.
   */
  readonly typePredicate: (value: unknown) => value is T;

  /**
   * The `encodedPredicate` is used when decoding / parsing.
   * It should return `true` if the given value is a valid encoding used
   * by this plugin, i.e. it appears to be valid for `.decode`.
   */
  readonly encodedPredicate: (value: unknown) => value is E;

  /**
   * `.encode` encodes non-JSON-safe type `T` into JSON-safe type `E`
   */
  readonly encode: (value: T) => E;

  /**
   * `.decode` is the reverse of `.encode`:
   * it decodes JSON-safe type `E` into non-JSON-safe type `T`
   */
  readonly decode: (encoded: E) => T;
};

/**
 * Convenience function to help with typing
 */
export const createPlugin = <K extends string, T, E>(p: JSONPlugin<K, T, E>) =>
  p;
