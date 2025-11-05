// Silence console warnings during development
const originalError = console.error;

console.error = (...args) => {
  if (
    typeof args[0] === 'string' &&
    (args[0].includes('source-map') || args[0].includes('sourcemap'))
  ) {
    return;
  }
  originalError.call(console, ...args);
};