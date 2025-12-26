import { crx } from "@crxjs/vite-plugin";
import { defineConfig } from "vite";

import manifest from "./manifest.config.js";

export default defineConfig({
	plugins: [crx({ manifest })],
	envPrefix: "PR_",
	build: {},
	server: {
		cors: {
			origin: [/chrome-extension:\/\//],
		},
	},
});
