/**
 * `done` turns true once the app has finished its first render. Components that should only do
 * something on a fresh page load (like the home loading screen) check it while rendering.
 */
export const boot = { done: false };
