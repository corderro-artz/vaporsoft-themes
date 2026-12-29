// Every key of Zed's theme schema, given a role from scripts/lib/roles.js ("role" or "role/opacity in %").
// check-theme.mjs fails when a key of scripts/reference/zed-keys.json is missing here.

export const ui = {
	// Window and surfaces
	background: "side",
	"surface.background": "side",
	"elevated_surface.background": "panel",
	border: "frame",
	"border.variant": "line",
	"border.focused": "focus",
	"border.selected": "accent",
	"border.transparent": "none",
	"border.disabled": "line",

	// Buttons and fields, then the ones without a ground of their own
	"element.background": "panel",
	"element.hover": "neutral-hover",
	"element.active": "active",
	"element.selected": "active",
	"element.disabled": "wash",
	"element.selection_background": "selection",
	"ghost_element.background": "none",
	"ghost_element.hover": "hover",
	"ghost_element.active": "active",
	"ghost_element.selected": "active",
	"ghost_element.disabled": "none",
	"drop_target.background": "selection-soft",
	"drop_target.border": "accent",

	// Text and icons
	text: "ink",
	"text.muted": "soft",
	"text.placeholder": "mute",
	"text.disabled": "mute/80",
	"text.accent": "accent",
	icon: "soft",
	"icon.muted": "mute",
	"icon.disabled": "mute/80",
	"icon.placeholder": "mute",
	"icon.accent": "accent",
	"link_text.hover": "accent",

	// Bars, tabs and panels: the open file sits on the code ground
	"title_bar.background": "shell",
	"title_bar.inactive_background": "chrome",
	// Zed has no text colour of its own for this bar, so it cannot be solid carmine as in VS Code
	"status_bar.background": "shell",
	"toolbar.background": "ground",
	"tab_bar.background": "chrome",
	"tab.inactive_background": "chrome",
	"tab.active_background": "ground",
	"panel.background": "side",
	"panel.focused_border": "accent",
	"panel.indent_guide": "line",
	"panel.indent_guide_hover": "frame",
	"panel.indent_guide_active": "accent/60",
	"panel.overlay_background": "side",
	"panel.overlay_hover": "neutral-hover",
	"pane.focused_border": "accent",
	"pane_group.border": "line",

	// Scrollbar and minimap
	"scrollbar.thumb.background": "ink/14",
	"scrollbar.thumb.hover_background": "ink/24",
	"scrollbar.thumb.active_background": "ink/36",
	"scrollbar.thumb.border": "none",
	"scrollbar.track.background": "none",
	"scrollbar.track.border": "line",
	"minimap.thumb.background": "ink/8",
	"minimap.thumb.hover_background": "ink/14",
	"minimap.thumb.active_background": "ink/20",
	"minimap.thumb.border": "none",

	// Editor
	"editor.foreground": "code",
	"editor.background": "ground",
	"editor.gutter.background": "ground",
	"editor.subheader.background": "side",
	"editor.code_lens.foreground": "comment",
	"editor.active_line.background": "line-wash",
	"editor.highlighted_line.background": "ink/6",
	"editor.debugger_active_line.background": "warn/24",
	"editor.line_number": "comment/80",
	"editor.active_line_number": "accent",
	"editor.hover_line_number": "soft",
	"editor.invisible": "mute/45",
	"editor.wrap_guide": "line",
	"editor.active_wrap_guide": "frame",
	"editor.indent_guide": "line",
	"editor.indent_guide_active": "accent/60",
	"editor.document_highlight.read_background": "ink/7",
	"editor.document_highlight.write_background": "selection-soft",
	"editor.document_highlight.bracket_background": "ink/12",
	"search.match_background": "find-soft",
	"search.active_match_background": "find",

	// Diffs and version control
	"editor.diff_hunk.added.background": "ok/12",
	"editor.diff_hunk.added.hollow_background": "ok/5",
	"editor.diff_hunk.added.hollow_border": "ok/50",
	"editor.diff_hunk.deleted.background": "danger/12",
	"editor.diff_hunk.deleted.hollow_background": "danger/5",
	"editor.diff_hunk.deleted.hollow_border": "danger/50",
	"version_control.added": "ok",
	"version_control.deleted": "danger",
	"version_control.modified": "change",
	"version_control.renamed": "string",
	"version_control.conflict": "warn",
	"version_control.ignored": "mute/80",
	"version_control.word_added": "ok/26",
	"version_control.word_deleted": "danger/26",
	"version_control.conflict_marker.ours": "ok/12",
	"version_control.conflict_marker.theirs": "blue/12",

	// Terminal
	"terminal.background": "ground",
	"terminal.foreground": "code",
	"terminal.ansi.background": "ground",
	"terminal.bright_foreground": "ink",
	"terminal.dim_foreground": "mute",
	"terminal.ansi.black": "ansi-black",
	"terminal.ansi.bright_black": "ansi-bright-black",
	"terminal.ansi.dim_black": "ansi-black/70",
	"terminal.ansi.red": "ansi-red",
	"terminal.ansi.bright_red": "ansi-bright-red",
	"terminal.ansi.dim_red": "ansi-red/70",
	"terminal.ansi.green": "ansi-green",
	"terminal.ansi.bright_green": "ansi-bright-green",
	"terminal.ansi.dim_green": "ansi-green/70",
	"terminal.ansi.yellow": "ansi-yellow",
	"terminal.ansi.bright_yellow": "ansi-bright-yellow",
	"terminal.ansi.dim_yellow": "ansi-yellow/70",
	"terminal.ansi.blue": "ansi-blue",
	"terminal.ansi.bright_blue": "ansi-bright-blue",
	"terminal.ansi.dim_blue": "ansi-blue/70",
	"terminal.ansi.magenta": "ansi-magenta",
	"terminal.ansi.bright_magenta": "ansi-bright-magenta",
	"terminal.ansi.dim_magenta": "ansi-magenta/70",
	"terminal.ansi.cyan": "ansi-cyan",
	"terminal.ansi.bright_cyan": "ansi-bright-cyan",
	"terminal.ansi.dim_cyan": "ansi-cyan/70",
	"terminal.ansi.white": "ansi-white",
	"terminal.ansi.bright_white": "ansi-bright-white",
	"terminal.ansi.dim_white": "ansi-white/70",

	// Vim and Helix modes: normal is the accent, the others are states
	"vim.normal.background": "fill",
	"vim.normal.foreground": "on-fill",
	"vim.insert.background": "ok",
	"vim.insert.foreground": "ground",
	"vim.replace.background": "danger",
	"vim.replace.foreground": "ground",
	"vim.visual.background": "string",
	"vim.visual.foreground": "ground",
	"vim.visual_line.background": "string",
	"vim.visual_line.foreground": "ground",
	"vim.visual_block.background": "string",
	"vim.visual_block.foreground": "ground",
	"vim.yank.background": "find",
	"vim.helix_normal.background": "fill",
	"vim.helix_normal.foreground": "on-fill",
	"vim.helix_select.background": "string",
	"vim.helix_select.foreground": "ground",
	"vim.helix_jump_label.foreground": "accent",

	"debugger.accent": "danger",
};

// Each state gets its text, a tinted ground and a border
const states = {
	conflict: "warn", created: "ok", deleted: "danger", error: "danger", info: "info", modified: "change",
	renamed: "string", success: "ok", warning: "warn",
};
const quietStates = { hidden: "mute/80", hint: "slate", ignored: "mute/80", predictive: "comment", unreachable: "mute" };

for (const [state, role] of Object.entries(states)) {
	Object.assign(ui, {
		[state]: role,
		[`${state}.background`]: role in { ok: 1, warn: 1, danger: 1, info: 1 } ? `${role}-tint` : `${role}/12`,
		[`${state}.border`]: `${role}/40`,
	});
}
for (const [state, role] of Object.entries(quietStates)) {
	Object.assign(ui, { [state]: role, [`${state}.background`]: "wash", [`${state}.border`]: "line" });
}

// Rainbow brackets: the outermost pair stays quiet
export const accents = ["quiet", "string", "modifier", "call", "type", "mute"];

// You, then the people you share a project with
export const players = ["accent", "string", "ok", "blue", "violet", "teal", "slate", "soft"];

const italic = { font_style: "italic" };
const bold = { font_weight: 700 };

// The same steps as in packages/vscode/scripts/syntax.js: functions are bold where written and a tint of carmine where called
export const syntax = {
	comment: ["comment", italic], "comment.doc": ["comment", italic],
	keyword: ["keyword"], "keyword.operator": ["keyword"], "keyword.import": ["modifier"], "keyword.directive": ["modifier"], "keyword.preproc": ["modifier"], preproc: ["modifier"],
	boolean: ["number"], "constant.builtin": ["number"], "variable.special": ["modifier"], "variable.builtin": ["modifier"],
	string: ["string"], "string.regex": ["string"], "string.special": ["string"], "string.special.symbol": ["number"], "string.doc": ["comment", italic],
	"text.literal": ["number"], "string.escape": ["escape"],
	number: ["number"], constant: ["number"], variant: ["number"],
	type: ["type"], "type.builtin": ["builtin"], enum: ["type"], concept: ["type"], namespace: ["builtin"], module: ["builtin"],
	tag: ["tag"], "tag.doctype": ["tag"], "tag.component.jsx": ["type"], label: ["type"], lifetime: ["modifier"],
	selector: ["type"], "selector.id": ["call"], "selector.pseudo": ["modifier"], "property.json_key": ["type"], attribute: ["attribute"],
	function: ["call"], "function.definition": ["func", bold], "function.special.definition": ["func", bold], "function.kwargs": ["param"], constructor: ["type"],
	variable: ["code"], "variable.parameter": ["param"], property: ["member"], "variable.other.member": ["member"], embedded: ["code"], primary: ["code"],
	operator: ["operator"], text: ["code"], nested: ["code"],
	punctuation: ["punct"], "punctuation.bracket": ["punct"], "punctuation.delimiter": ["punct"], "punctuation.special": ["escape"],
	"punctuation.list_marker": ["keyword"], "punctuation.markup": ["punct"], "punctuation.embedded": ["escape"],
	title: ["accent", bold], markup: ["code"], "markup.heading": ["accent", bold], "markup.link": ["call"], emphasis: ["ink", italic], "emphasis.strong": ["ink", bold],
	strikethrough: ["mute"], link_text: ["string"], link_uri: ["call", italic],
	"diff.plus": ["ok"], "diff.minus": ["danger"], "diff.delta": ["change"],
	hint: ["comment"], predictive: ["comment", italic],
};
