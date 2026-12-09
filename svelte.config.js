// Tauri doesn't have a Node.js server to do proper SSR
// so we use adapter-static with a fallback to index.html to put the site in SPA mode
// See: https://svelte.dev/docs/kit/single-page-apps
// See: https://v2.tauri.app/start/frontend/sveltekit/ for more info
import adapter from "@sveltejs/adapter-static";
import { vitePreprocess } from "@sveltejs/vite-plugin-svelte";
import { readFileSync } from "node:fs";

// Pin the app version name. SvelteKit defaults it to Date.now(), and this config is loaded
// again in a separate process when the SPA fallback (index.html) is rendered, so the two got
// different timestamps -> index.html set `__sveltekit_<a>` while the JS read `__sveltekit_<b>`,
// kit.start() threw on `undefined.data`, and the transparent window stayed blank.
const pkg = JSON.parse(readFileSync(new URL("./package.json", import.meta.url), "utf8"));

/** @type {import('@sveltejs/kit').Config} */
const config = {
  preprocess: vitePreprocess(),
  kit: {
    adapter: adapter({
      fallback: "index.html",
    }),
    version: {
      name: pkg.version,
    },
  },
};

export default config;
