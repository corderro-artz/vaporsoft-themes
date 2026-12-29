// What each colour of the design system does in an editor. The maps of VS Code and Zed name only these roles,
// so a colour is decided once and every theme follows.
//
// A theme has no colours of its own: each role below is the name of a colour in tokens/design-system.json,
// or that colour at an opacity ("carmine/12" is 12 %). Both builds stop at a name the design system does not have.
//
// The base of every theme is paper, ink and carmine. Light is ink on paper, with a blush of carmine in the frame.
// Dark is paper on ink, with carmine only as its accent. Code stands on the two ramps: carmine for the language, ink for values.
const { alpha } = require("./color");
const system = require("../../tokens/design-system.json");

const NONE = "#00000000";

// role: "name" for both modes, or ["light", "dark"]
const standard = {
	// Grounds
	shell: "theme-frame",
	chrome: "theme-side",
	side: "theme-side",
	ground: "theme-ground",
	panel: "theme-raised",
	well: "theme-well",

	// Text
	ink: "ink",
	soft: "soft",
	mute: "theme-mute",
	slate: "theme-mute",
	quiet: ["soft", "mute"],

	// Hairlines: `edge` between the areas of the window, `line` inside one, `frame` around a box, `rule` around the current line
	edge: "theme-line",
	line: "theme-line",
	frame: ["theme-line", "line-strong"],
	rule: ["carmine/16", "ink/8"],

	// The accent. The status bar is the carmine bar of the logo on paper, and ink with a carmine mark in dark
	accent: "carmine",
	focus: "focus",
	pick: ["carmine", "code-escape"],
	title: ["carmine", "ink"],
	bar: ["carmine", "theme-frame"],
	"on-bar": ["brand-paper", "soft"],
	"bar-line": "carmine-400",
	mark: ["carmine-500", "carmine-400"],
	"on-mark": "brand-paper",
	fill: "carmine-400",
	"fill-hover": ["carmine-500", "carmine-fill"],
	"on-fill": "brand-paper",
	tint: "carmine-tint",

	// Rows and hovers: a wash of carmine on paper, a wash of paper on ink. Selected code is carmine in both
	hover: ["carmine/7", "ink/5"],
	wash: ["carmine/12", "ink/8"],
	active: ["carmine/18", "ink/12"],
	"line-wash": ["carmine/2", "ink/3"],
	"neutral-hover": ["carmine-tint", "line"],
	selection: ["carmine-400/22", "carmine-400/42"],
	"selection-soft": ["carmine-400/12", "carmine-400/24"],
	find: ["code-string/34", "code-string/50"],
	"find-soft": ["code-string/16", "code-string/24"],

	// States. `warn` is the only yellow: it marks and writes warnings and conflicts, and fills their badges
	ok: "ok",
	warn: "warn",
	"on-warn": ["brand-paper", "brand-graphite"],
	danger: "danger",
	info: "soft",
	change: "code-string",
	"ok-tint": "ok-tint",
	"warn-tint": "warn-tint",
	"danger-tint": "danger-tint",
	"info-tint": "info-tint",
	blue: "term-blue",
	violet: "term-magenta",
	teal: "term-cyan",
	"chart-orange": "chart-4",

	// Code
	code: "code-ink",
	func: "code-ink",
	keyword: "code-keyword",
	tag: "code-keyword",
	modifier: "code-modifier",
	call: "code-func",
	type: "code-type",
	builtin: "code-builtin",
	attribute: "code-attribute",
	string: "code-string",
	number: "code-number",
	escape: "code-escape",
	member: "code-member",
	param: "code-param",
	operator: "code-operator",
	punct: "code-punct",
	delim: "code-punct",
	comment: "code-comment",

	shadow: ["overlay/16", "overlay/64"],
};

// The 16 colours of the terminal
for (const name of ["black", "red", "green", "yellow", "blue", "magenta", "cyan", "white"]) {
	standard[`ansi-${name}`] = `term-${name}`;
	standard[`ansi-bright-${name}`] = `term-bright-${name}`;
}

const same = (roles, name) => Object.fromEntries(roles.map((role) => [role, name]));

// What a variant changes in the table above
const changes = {
	standard: {},

	// One ground for the whole window, no lines between its areas
	flat: { ...same(["shell", "chrome", "side", "well"], "theme-ground"), edge: NONE, frame: "theme-line", bar: ["carmine", "theme-ground"] },

	// Every surface is pure black, so its pixels are off. Hairlines alone part the areas
	oled: same(["shell", "ground", "chrome", "side", "panel", "well", "bar"], "overlay"),

	// Pure white or black, no tinted grounds, and each word on a step of its ramp that reads at 7:1
	contrast: {
		...same(["shell", "ground", "chrome", "side", "panel", "well", "ok-tint", "warn-tint", "danger-tint", "info-tint", "tint"], ["bg", "overlay"]),
		...same(["mute", "slate", "quiet", "edge", "line", "frame", "comment", "punct", "delim"], "soft"),
		...same(["accent", "focus", "keyword", "tag", "escape", "ansi-red"], ["carmine", "code-escape"]),
		pick: ["carmine-500", "carmine-50"],
		...same(["modifier", "operator"], ["carmine", "carmine-100"]),
		builtin: ["carmine-500", "carmine-100"],
		"ansi-bright-black": ["soft", "ink-100"],
		...same(["on-fill", "on-bar", "on-mark"], "on-carmine"),
		"on-warn": ["on-carmine", "brand-graphite"],
		bar: ["carmine", "overlay"],
		"fill-hover": "carmine-500",
		"neutral-hover": ["line", "line-strong"],
		hover: "ink/7",
		wash: "ink/10",
		active: "ink/14",
	},
};

/** @param {"light"|"dark"} mode @param {"standard"|"flat"|"oled"|"contrast"} variant */
function rolesOf(mode, variant = "standard") {
	const colours = system[mode];
	const read = (name) => {
		if (name === NONE) return NONE;
		const [token, percent] = name.split("/");
		if (!colours[token]) throw new Error(`The design system has no colour "${token}"`);
		return percent ? alpha(colours[token], Number(percent)) : colours[token];
	};
	const roles = { none: NONE };
	for (const [role, name] of Object.entries({ ...standard, ...changes[variant] })) {
		roles[role] = read(Array.isArray(name) ? name[mode === "light" ? 0 : 1] : name);
	}
	return roles;
}

/** Reads "role" or "role/40" (40 % opacity) against a set of roles. */
function resolve(expression, roles) {
	const [role, percent] = expression.split("/");
	if (!(role in roles)) throw new Error(`Unknown role "${role}" in "${expression}"`);
	return percent === undefined ? roles[role] : alpha(roles[role], Number(percent));
}

module.exports = { resolve, rolesOf };
