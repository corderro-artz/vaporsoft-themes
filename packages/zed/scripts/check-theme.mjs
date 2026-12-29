#!/usr/bin/env node
// Fails when themes/vaporsoft.json leaves anything to Zed's defaults, sets something Zed does not know,
// uses a colour that is not in the design system, or is hard to read.
import { readFileSync } from "node:fs";
import colorTools from "../../../scripts/lib/color.js";

const { contrast, over } = colorTools;
const read = (path) => JSON.parse(readFileSync(new URL(path, import.meta.url), "utf8"));
const { keys, captures, commit, date } = read("./reference/zed-keys.json");
const family = read("../themes/vaporsoft.json");
const system = read("../../../tokens/design-system.json");

const HEX = /^#[0-9a-f]{6}([0-9a-f]{2})?$/;
const extra = ["background.appearance", "accents", "players", "syntax"];
const quiet = new Set(["text.disabled", "icon.disabled", "editor.line_number"]); // dim on purpose: 3:1 is enough
const errors = [];

for (const { name, appearance, style } of family.themes) {
	const report = (message, list) => list.length && errors.push(`${name}: ${message}: ${list.join(", ")}`);
	const all = [...keys, ...extra];
	report("missing keys", all.filter((key) => !(key in style)));
	report("keys Zed does not know", Object.keys(style).filter((key) => !all.includes(key)));
	report("not #rrggbb or #rrggbbaa", keys.filter((key) => !HEX.test(style[key])));
	if (!["light", "dark"].includes(appearance)) errors.push(`${name}: appearance is ${appearance}`);
	if (style.players.length < 8) errors.push(`${name}: fewer than 8 players`);

	// Zed takes the longest style that a capture starts with
	const styled = Object.keys(style.syntax);
	report("captures without a colour", captures.filter((c) => !styled.some((s) => c === s || c.startsWith(`${s}.`))));

	// No colour of its own: each one, without its opacity, is a colour of the design system
	const own = new Set(Object.values(system[appearance]));
	const used = JSON.stringify(style).match(/#[0-9a-f]{6}(?:[0-9a-f]{2})?(?=")/g).filter((hex) => hex !== "#00000000" && !own.has(hex.slice(0, 7)));
	report("not from the design system", [...new Set(used)]);

	const editor = style["editor.background"];
	const low = [];
	const measure = (label, text, ground, least = 4.5) => {
		const ratio = contrast(text, over(ground, editor));
		if (ratio < least) low.push(`${label} ${ratio.toFixed(2)} < ${least}`);
	};
	for (const [capture, { color }] of Object.entries(style.syntax)) {
		measure(`syntax ${capture}`, color, editor);
		measure(`syntax ${capture} on the current line`, color, style["editor.active_line.background"]);
		measure(`syntax ${capture} when selected`, color, style.players[0].selection, 3);
	}
	for (const key of keys.filter((k) => /^terminal\.ansi\.(bright_)?(red|green|yellow|blue|magenta|cyan|white)$/.test(k))) measure(key, style[key], editor);
	for (const key of keys.filter((k) => /^(text|icon)(\.|$)/.test(k) || k === "editor.line_number")) {
		for (const ground of ["panel.background", "elevated_surface.background"]) measure(`${key} on ${ground}`, style[key], style[ground], quiet.has(key) ? 3 : 4.5);
	}
	for (const key of keys.filter((k) => /^vim\..*\.foreground$/.test(k) && !k.includes("jump"))) measure(key, style[key], style[key.replace("foreground", "background")]);
	for (const state of ["conflict", "created", "deleted", "error", "info", "modified", "renamed", "success", "warning"]) measure(state, style[state], style[`${state}.background`]);
	report("hard to read", low);
	if (!errors.length) console.log(`ok    ${name}: ${keys.length} of ${keys.length} keys, ${captures.length} of ${captures.length} syntax captures`);
}

if (errors.length) {
	for (const error of errors) console.error(`error ${error}`);
	process.exit(1);
}
console.log(`Nothing is left to the defaults of Zed (source of ${date}, ${commit}).`);
