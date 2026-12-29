#!/usr/bin/env node
// Fails when a theme leaves anything to the editor's defaults, sets something VS Code does not know,
// uses a colour that is not in the design system, or is hard to read.
const fs = require("node:fs");
const path = require("node:path");
const { contrast, over } = require("../../../scripts/lib/color");
const { leftOut } = require("./workbench");
const { areas, plainModifiers } = require("./syntax");
const { variants } = require("./variants");
const system = require("../../../tokens/design-system.json");
const { colors: knownColors, vscode } = require("./reference/vscode-colors.json");
const { scopes: knownScopes, semantic: knownSemantic } = require("./reference/vscode-scopes.json");

const themeDir = path.resolve(__dirname, "../themes");
const HEX = /^#[0-9a-f]{6}([0-9a-f]{2})?$/;

// Text that is dim on purpose: 3:1 is enough for it
const quiet = new Set(["editorLineNumber.foreground", "disabledForeground", "gitDecoration.ignoredResourceForeground"]);
// The design system has no darker step of these six, so on pure white they stay at its 5.4:1 to 6.6:1
const states = ["danger", "ok", "warn", "info", "term-magenta", "term-cyan"].map((name) => system.light[name]);
// Text whose ground is not the `.background` beside it
const grounds = {
	foreground: "editor.background", descriptionForeground: "sideBar.background", "textLink.foreground": "editor.background",
	"icon.foreground": "sideBar.background", "editorLineNumber.foreground": "editorGutter.background", disabledForeground: "editorWidget.background",
	"input.placeholderForeground": "input.background", "list.highlightForeground": "sideBar.background", "tab.activeForeground": "tab.activeBackground",
	"tab.inactiveForeground": "tab.inactiveBackground", "tab.unfocusedActiveForeground": "tab.unfocusedActiveBackground",
	"tab.unfocusedInactiveForeground": "tab.unfocusedInactiveBackground", "titleBar.activeForeground": "titleBar.activeBackground",
	"titleBar.inactiveForeground": "titleBar.inactiveBackground", "panelTitle.activeForeground": "panel.background",
	"panelTitle.inactiveForeground": "panel.background", "activityBar.inactiveForeground": "activityBar.background",
	"button.secondaryForeground": "button.secondaryBackground", "statusBar.debuggingForeground": "statusBar.debuggingBackground",
	"statusBarItem.remoteForeground": "statusBarItem.remoteBackground", "statusBarItem.errorForeground": "statusBarItem.errorBackground",
	"statusBarItem.warningForeground": "statusBarItem.warningBackground", "list.activeSelectionForeground": "list.activeSelectionBackground",
	"menu.selectionForeground": "menu.selectionBackground", "inputOption.activeForeground": "inputOption.activeBackground",
	"testing.message.error.badgeForeground": "testing.message.error.badgeBackground", "breadcrumb.foreground": "breadcrumb.background",
	"extensionButton.prominentForeground": "extensionButton.prominentBackground", "editorCodeLens.foreground": "editor.background",
	"editorSuggestWidget.highlightForeground": "editorSuggestWidget.background", "quickInputList.focusForeground": "quickInput.background",
};

/** Does a rule with this selector colour this scope? A rule for "string" also colours "string.quoted". */
function matches(selector, scope) {
	const parts = selector.split(" ");
	const wanted = scope.split(" ");
	const covers = (rule, target) => target === rule || target.startsWith(`${rule}.`);
	return parts.length <= wanted.length && parts.every((part, i) => covers(part, wanted[wanted.length - parts.length + i]));
}

function check({ label, file, mode, variant }) {
	const errors = [];
	const theme = JSON.parse(fs.readFileSync(path.join(themeDir, file), "utf8"));
	const { colors, tokenColors, semanticTokenColors } = theme;
	const report = (message, list) => list.length && errors.push(`${message}: ${list.join(", ")}`);

	// Every colour, and no other
	const allowed = Object.keys(leftOut).filter((id) => leftOut[id].except !== variant);
	const expected = knownColors.filter((id) => !allowed.includes(id));
	report("missing colours", expected.filter((id) => !(id in colors)));
	report("colours VS Code does not know", Object.keys(colors).filter((id) => !knownColors.includes(id)));
	report("colours that should be left out", Object.keys(colors).filter((id) => allowed.includes(id)));
	report("not #rrggbb or #rrggbbaa", Object.entries(colors).filter(([, v]) => !HEX.test(v)).map(([id]) => id));

	// No colour of its own: each one, without its opacity, is a colour of the design system
	const own = new Set(Object.values(system[mode]));
	const used = [...Object.entries(colors), ...[...tokenColors.map((rule) => [rule.name, rule.settings]), ...Object.entries(semanticTokenColors)].map(([name, style]) => [name, style.foreground])];
	report("not from the design system", used.filter(([, v]) => v && v !== "#00000000" && !own.has(v.slice(0, 7))).map(([name, v]) => `${name} ${v}`));

	// Every scope and token type
	const selectors = tokenColors.flatMap((rule) => rule.scope);
	report("scopes listed twice", selectors.filter((s, i) => selectors.indexOf(s) !== i));
	report("scopes without a colour", knownScopes.filter((s) => !areas.includes(s) && !selectors.some((selector) => matches(selector, s))));
	report("rules without a colour", tokenColors.filter((rule) => !HEX.test(rule.settings.foreground)).map((rule) => rule.name));
	report("token types without a colour", knownSemantic.filter((t) => !plainModifiers.includes(t) && !(t in semanticTokenColors)));
	if (theme.semanticHighlighting !== true) errors.push("semanticHighlighting is off");

	// Readable text: 4.5:1, and 7:1 in high contrast
	const floor = variant === "contrast" ? 7 : 4.5;
	const editor = colors["editor.background"];
	const low = [];
	const measure = (name, text, ground, least) => {
		if (!text || !ground) return; // named above as missing
		if (least > 4.5 && mode === "light" && [text, ground].some((colour) => states.includes(colour))) least = 4.5;
		const ratio = contrast(text, over(ground, editor));
		if (ratio < least) low.push(`${name} ${ratio.toFixed(2)} < ${least}`);
	};
	for (const id of Object.keys(colors)) {
		const beside = id.endsWith(".foreground") ? id.replace(/foreground$/, "background") : undefined;
		const ground = grounds[id] ?? (beside && beside in colors ? beside : undefined);
		if (!ground || /Cursor|MultiCursor/.test(id)) continue;
		measure(id, colors[id], colors[ground], quiet.has(id) ? 3 : floor);
	}
	for (const id of Object.keys(colors).filter((id) => /^terminal\.ansi/.test(id) && !/Black$/.test(id))) measure(id, colors[id], editor, floor);
	for (const { name, settings } of tokenColors) {
		measure(`"${name}"`, settings.foreground, editor, floor);
		measure(`"${name}" on the current line`, settings.foreground, colors["editor.lineHighlightBackground"], variant === "contrast" ? 6 : 4.5);
		for (const id of ["editor.selectionBackground", "diffEditor.insertedLineBackground", "diffEditor.removedLineBackground"]) {
			measure(`"${name}" on ${id}`, settings.foreground, colors[id], 3);
		}
	}
	report("hard to read", low);

	if (!errors.length) {
		const skipped = allowed.length ? `, ${allowed.length} left out on purpose` : "";
		console.log(`ok    ${label}: ${Object.keys(colors).length} of ${knownColors.length} colours${skipped}, ${selectors.length} scopes, ${Object.keys(semanticTokenColors).length} token types`);
	}
	return errors.map((error) => `${label}: ${error}`);
}

function runValidation() {
	const errors = variants.flatMap(check);
	const labels = JSON.stringify(require("../package.json").contributes.themes.map((theme) => [theme.label, theme.path]).sort());
	if (labels !== JSON.stringify(variants.map((v) => [v.label, `./themes/${v.file}`]).sort())) {
		errors.push("package.json and variants.js name different themes");
	}
	if (errors.length) {
		for (const error of errors) console.error(`error ${error}`);
		process.exit(1);
	}
	console.log(`Nothing is left to the defaults of VS Code ${vscode}.`);
}

if (require.main === module) runValidation();

module.exports = { runValidation };
