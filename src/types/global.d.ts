/** Timer globals used by React Native (available before node_modules install) */
declare function setTimeout(
  handler: () => void,
  timeout?: number,
): number;

declare function clearTimeout(handle: number): void;
