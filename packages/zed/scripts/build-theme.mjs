#!/usr/bin/env node
// Builds themes/vaporsoft.json: design system tokens -> roles (scripts/lib/roles.js) -> zed-map.mjs.
// The JSON file is output. Edit the map, never the file.
import { writeFileSync } from "node:fs";
import roleTools from "../../../scripts/lib/roles.js";
import colorTools from "../../../scripts/lib/color.js";
import { accents, players, syntax, ui } from "./zed-map.mjs";

const { resolve, rolesOf } = roleTools;

function buildTheme(name, appearance) {
	const roles = rolesOf(appearance);
	const color = (expression) => resolve(expression, roles);
	return {
		name,
		appearance,
		style: {
			"background.appearance": "opaque",
			...Object.fromEntries(Object.entries(ui).map(([key, role]) => [key, color(role)])),
			accents: accents.map(color),
			players: players.map((role) => ({ cursor: color(role), background: color(role), selection: colorTools.alpha(color(role), appearance === "light" ? 18 : 30) })),
			syntax: Object.fromEntries(Object.entries(syntax).map(([capture, [role, font]]) => [capture, { color: color(role), ...font }])),
		},
	};
}

const family = {
	$schema: "https://zed.dev/schema/themes/v0.2.0.json",
	name: "Vaporsoft",
	author: "Vaporsoft",
	themes: [buildTheme("Vaporsoft Dark", "dark"), buildTheme("Vaporsoft Light", "light")],
};

writeFileSync(new URL("../themes/vaporsoft.json", import.meta.url), JSON.stringify(family, null, "\t") + "\n");
console.log(`Built ${family.themes.length} themes.`);
