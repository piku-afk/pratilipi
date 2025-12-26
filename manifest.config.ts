import { defineManifest } from "@crxjs/vite-plugin";

import packageJson from "./package.json";

export default defineManifest({
	name: packageJson.name,
	manifest_version: 3,
	version: packageJson.version,
	icons: {},
	permissions: ["tabs", "scripting"],
	host_permissions: ["<all_urls>"],
	action: {
		default_icon: "src/assets/icon-32x32.png",
		default_popup: "src/index.html",
	},
});
