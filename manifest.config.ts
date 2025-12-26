import { defineManifest } from "@crxjs/vite-plugin";

import packageJson from "./package.json";

export default defineManifest({
	name: "Pratilipi",
	manifest_version: 3,
	version: packageJson.version,
	icons: {},
	action: {
		default_popup: "src/index.html",
	},
});
