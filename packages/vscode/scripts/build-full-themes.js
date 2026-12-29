#!/usr/bin/env node
// Builds themes/*.json: design system tokens -> roles (scripts/lib/roles.js) -> workbench.js and syntax.js.
// The JSON files are output. Edit the maps, never the files.
const fs = require("node:fs");
const path = require("node:path");
const { resolve, rolesOf } = require("../../../scripts/lib/roles");
const { contrastOnly, workbench } = require("./workbench");
const { rules, semantic } = require("./syntax");
const { variants } = require("./variants");
const { runValidation } = require("./validate-theme-coverage");

const themeDir = path.resolve(__dirname, "../themes");

function buildTheme({ label, mode, variant }) {
	const roles = rolesOf(mode, variant);
	const map = variant === "contrast" ? { ...workbench, ...contrastOnly } : workbench;

	return {
		$schema: "vscode://schemas/color-theme",
		name: label,
		type: variant === "contrast" ? (mode === "light" ? "hcLight" : "hcDark") : mode,
		colors: Object.fromEntries(Object.keys(map).sort().map((id) => [id, resolve(map[id], roles)])),
		tokenColors: rules.map(({ name, role, fontStyle, scopes }) => ({
			name,
			scope: scopes,
			settings: { foreground: resolve(role, roles), ...(fontStyle === undefined ? {} : { fontStyle }) },
		})),
		semanticHighlighting: true,
		semanticTokenColors: Object.fromEntries(
			Object.entries(semantic).map(([token, style]) => {
				const { role, ...font } = typeof style === "string" ? { role: style } : style;
				return [token, role ? { foreground: resolve(role, roles), ...font } : font];
			}),
		),
	};
}

for (const variant of variants) {
	fs.writeFileSync(path.join(themeDir, variant.file), JSON.stringify(buildTheme(variant), null, "\t") + "\n");
}
console.log(`Built ${variants.length} themes.`);
runValidation();
