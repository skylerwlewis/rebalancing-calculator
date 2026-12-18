import { defineConfig } from "cf/config";

export default defineConfig({
	worker: {
		name: "rebalancing-calculator",
		compatibilityDate: "2026-04-08",
		compatibilityFlags: [
			"nodejs_compat",
		],
		observability: {
			enabled: true,
		},
		assets: {
			notFoundHandling: "single-page-application",
		},
	},
});
