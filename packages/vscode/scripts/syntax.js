// How code is coloured: two ramps (carmine, and ink to paper), one step for each kind of word.
// `scopes` are TextMate scopes; the longest match wins, so a rule can refine an earlier one.

const rules = [
	{
		name: "Plain code",
		role: "code",
		scopes: [
			"string.regexp source.ruby.embedded", "string punctuation.section.embedded source",
			"entity.name.variable", "entity.name.operator",
			"meta.embedded", "source.groovy.embedded", "meta.template.expression",
			"string meta.image.inline.markdown", "variable", "variable.other", "variable.other.readwrite", "variable.name",
			"variable.other.constant", "constant.other.database-name", "constant.other.table-name", "support.variable",
			"support.other",
			"punctuation.definition.template-expression",
			"variable.language.wildcard.java", "variable.legacy.builtin.python",
		],
	},
	{
		name: "Comments",
		role: "comment",
		fontStyle: "italic",
		scopes: ["meta.resultLinePrefix.contextLinePrefix.search", "comment punctuation", "comment variable", "comment entity.name.type", "comment entity.name.tag", "comment", "comment.line", "comment.block", "comment.block.documentation", "punctuation.definition.comment", "string.comment", "string.quoted.docstring", "string.quoted.docstring punctuation.definition.string", "string.quoted.docstring punctuation.definition.string.begin", "string.quoted.docstring punctuation.definition.string.end"],
	},
	{
		name: "Keywords in comments",
		role: "comment",
		fontStyle: "italic bold",
		scopes: ["storage.type.class.jsdoc", "punctuation.definition.block.tag.jsdoc", "keyword.other.documentation", "comment.block.documentation storage.type"],
	},
	{
		name: "Keywords",
		role: "keyword",
		fontStyle: "",
		scopes: [
			"keyword", "keyword.control", "keyword.other", "storage", "storage.type",
			"keyword.type.go", "keyword.operator.new", "keyword.operator.expression", "keyword.operator.logical.python", "keyword.operator.sizeof", "keyword.operator.alignof",
			"keyword.operator.typeid", "keyword.operator.instanceof", "keyword.operator.wordlike", "keyword.operator.noexcept", "keyword.operator.cast",
			"keyword.operator.delete", "keyword.operator.quantifier.regexp", "keyword.operator.or.regexp", "keyword.control.anchor.regexp",
			"punctuation.definition.group.regexp", "punctuation.definition.group.assertion.regexp", "punctuation.definition.character-class.regexp",
			"punctuation.character.set.begin.regexp", "punctuation.character.set.end.regexp", "support.other.parenthesis.regexp",
			"punctuation.section.embedded.begin.php", "punctuation.section.embedded.end.php", "punctuation.definition.keyword",
			"keyword.other.unit.important", "keyword.other.important",
			"punctuation.definition.template-expression.begin", "punctuation.definition.template-expression.end", "punctuation.section.embedded.begin", "punctuation.section.embedded.end",
			"constant.language.import-export-all",
		],
	},
	{
		name: "Strings",
		role: "string",
		scopes: [
			"meta.preprocessor.string", "entity.name.import.go",
			"string", "string.quoted", "string.quoted.single", "string.quoted.double", "string.quoted.triple", "string.quoted.other", "string.unquoted",
			"string.interpolated", "string.other", "string.template", "string.tag", "string.value",
			"meta.embedded.assembly", "string.regexp", "constant.regexp", "constant.character", "constant.other.symbol",
			"support.constant.property-value", "support.constant.font-name", "string.other.link.title.markdown",
		],
	},
	{
		name: "Numbers and constants",
		role: "number",
		scopes: [
			"meta.preprocessor.numeric",
			"constant", "constant.language",
			"constant.numeric", "constant.numeric.integer", "constant.numeric.float", "constant.numeric.hex", "constant.numeric.octal", "keyword.operator.plus.exponent",
			"keyword.operator.minus.exponent", "constant.rgb-value", "constant.other.rgb-value", "constant.other.color.rgb-value", "support.constant.color",
			"support.constant", "constant.other", "constant.other.option",
			"variable.other.enummember", "entity.name.constant", "constant.sha.git-rebase", "support.constant.json",
			"punctuation.definition.constant", "entity.name.version",
		],
	},
	{
		name: "Escapes and placeholders",
		role: "escape",
		scopes: [
			"constant.character.escape", "constant.character.entity", "punctuation.definition.entity.html", "punctuation.definition.entity.xml", "constant.other.placeholder", "support.other.escape", "constant.character.set.regexp", "constant.other.character-class.regexp", "constant.other.character-class.set.regexp",
		],
	},
	{
		name: "Functions",
		role: "func",
		fontStyle: "bold",
		scopes: [
			"entity.global.clojure",
			"entity.name.function", "entity.name.method", "support.constant.handlebars", "source.powershell variable.other.member",
			"entity.name.operator.custom-literal",
		],
	},
	{
		name: "Style sheet variables",
		role: "member",
		fontStyle: "",
		scopes: [
			"variable.css", "variable.scss", "variable.less", "variable.other.less", "source.css variable", "variable.other.readwrite.less", "support.other.variable.less", "source.coffee.embedded",
		],
	},
	{
		name: "Types, classes and data keys",
		role: "type",
		fontStyle: "",
		scopes: [
			"support",
			"entity",
			"entity.name.type", "entity.name.class", "entity.name", "entity.other", "entity.other.inherited-class", "support.class",
			"storage.type.cs", "storage.type.generic.cs", "storage.type.modifier.cs", "storage.type.variable.cs", "storage.type.annotation.java",
			"storage.type.generic.java", "storage.type.java", "storage.type.object.array.java",
			"storage.type.token.java", "storage.type.groovy", "storage.type.annotation.groovy", "storage.type.parameters.groovy", "storage.type.generic.groovy",
			"storage.type.object.array.groovy", "meta.type.cast.expr", "meta.type.new.expr",
			"support.constant.math", "support.constant.dom", "entity.name.selector", "entity.name.label",
			"entity.other.attribute-name.class.css", "entity.other.attribute-name.class.mixin.css", "entity.other.attribute-name.parent.less", "entity.other.attribute-name.scss",
			"support.type.property-name.json", "support.type.property-name.toml", "entity.name.tag.yaml", "variable.other.key.toml", "keyword.other.definition.ini",
			"variable.other.alias.yaml", "variable.key.dotenv", "entity.other.attribute-name.class.less",
			"new.expr.js meta.function-call entity.name.function", "new.expr.js.jsx meta.function-call entity.name.function", "new.expr.ts meta.function-call entity.name.function", "new.expr.tsx meta.function-call entity.name.function",
		],
	},
	{ name: "Tags", role: "tag", fontStyle: "", scopes: ["entity.name.tag", ] },
	{ name: "Invalid code", role: "danger", scopes: ["brackethighlighter.unmatched", "carriage-return", "invalid", "invalid.illegal", "message.error"] },
	{ name: "Deprecated code", role: "warn", fontStyle: "strikethrough", scopes: ["invalid.deprecated"] },

	{
		name: "Operators",
		role: "operator",
		scopes: [
			"keyword.operator", "keyword.operator.assignment", "keyword.operator.arithmetic", "keyword.operator.logical", "keyword.operator.type.annotation",
		],
	},
	{
		name: "Punctuation",
		role: "punct",
		scopes: [
			"punctuation", "punctuation.separator", "punctuation.terminator", "punctuation.accessor", "punctuation.section.embedded",
			"punctuation.definition.tag", "brackethighlighter.angle", "brackethighlighter.curly", "brackethighlighter.quote", "brackethighlighter.round",
			"brackethighlighter.square", "brackethighlighter.tag", "support.type.property-name.json punctuation",
		],
	},
	{
		name: "Imports, modifiers, preprocessor and self",
		role: "modifier",
		fontStyle: "",
		scopes: [
			"storage.modifier", "storage.type.function.async", "variable.language", "variable.parameter.function.language.special.self",
			"keyword.control.import", "keyword.control.export", "keyword.control.from", "keyword.control.directive", "keyword.other.import",
			"keyword.other.package", "keyword.package", "keyword.other.using", "keyword.other.directive.using", "keyword.other.use",
			"keyword.other.namespace", "keyword.other.declaration-specifier.accessibility", "punctuation.definition.directive",
		],
	},
	{
		name: "Inheritance",
		role: "keyword",
		fontStyle: "",
		scopes: [
			"storage.modifier.extends", "storage.modifier.implements",
		],
	},
	{
		name: "Parameters",
		role: "param",
		scopes: [
			"variable.parameter", "entity.name.variable.parameter",
		],
	},
	{
		name: "Members and fields",
		role: "member",
		scopes: [
			"variable.other.property", "variable.other.object.property", "variable.object.property", "variable.other.member", "support.variable.property",
			"entity.name.variable.field", "entity.name.variable.property", "meta.object-literal.key",
		],
	},
	{
		name: "Quotes and units",
		role: "delim",
		fontStyle: "",
		scopes: [
			"punctuation.definition.string", "punctuation.definition.string.begin", "punctuation.definition.string.end", "storage.type.string.python",
			"keyword.other.unit",
		],
	},
	{
		name: "Calls and decorators",
		role: "call",
		fontStyle: "",
		scopes: [
			"support.function", "meta.function-call entity.name.function", "meta.function-call.generic.python", "meta.method-call entity.name.function",
			"meta.function.call entity.name.function", "entity.name.function.call", "entity.name.function.member", "entity.name.function.macro",
			"entity.name.function.support", "entity.name.function.cs", "entity.name.command", "support.function.git-rebase", "meta.attribute.rust",
			"entity.name.function.decorator", "meta.decorator variable.other.readwrite", "meta.decorator entity.name.function", "punctuation.decorator",
			"punctuation.definition.decorator", "punctuation.definition.annotation", "storage.type.annotation", "entity.other.attribute-name.id",
		],
	},
	{
		name: "Attributes and CSS properties",
		role: "attribute",
		fontStyle: "",
		scopes: [
			"meta.property-name", "entity.other.attribute-name", "support.type.property-name", "support.type.vendored.property-name",
		],
	},
	{
		name: "Built-in types and namespaces",
		role: "builtin",
		fontStyle: "",
		scopes: [
			"support.type", "support.type.primitive", "support.type.builtin", "support.class.builtin", "storage.type.numeric", "storage.type.primitive",
			"storage.type.built-in", "storage.type.core", "storage.type.sql", "storage.type.basic", "storage.type.string", "storage.type.numeric.go",
			"storage.type.byte.go", "storage.type.boolean.go", "storage.type.string.go", "storage.type.uintptr.go", "storage.type.error.go",
			"storage.type.rune.go", "storage.type.primitive.java", "storage.type.primitive.array.java", "storage.type.primitive.groovy",
			"storage.type.primitive.array.groovy", "keyword.type", "keyword.other.type.php", "entity.name.namespace", "entity.name.type.namespace",
			"entity.name.type.package", "entity.name.scope-resolution", "support.other.namespace", "storage.modifier.import.java",
			"storage.modifier.package.java",
		],
	},
	{
		name: "Components",
		role: "type",
		fontStyle: "",
		scopes: [
			"support.class.component",
		],
	},
	{
		name: "CSS tag selectors",
		role: "tag",
		fontStyle: "",
		scopes: [
			"entity.name.tag.css", "entity.name.tag.less", "entity.name.tag.scss",
		],
	},
	{
		name: "CSS id selectors",
		role: "call",
		fontStyle: "",
		scopes: [
			"entity.other.attribute-name.id.css", "source.css.less entity.other.attribute-name.id",
		],
	},
	{
		name: "CSS pseudo-classes",
		role: "modifier",
		fontStyle: "",
		scopes: [
			"entity.other.attribute-name.pseudo-class", "entity.other.attribute-name.pseudo-element", "entity.other.attribute-name.pseudo-class.css",
			"entity.other.attribute-name.pseudo-element.css", "punctuation.definition.entity.css",
		],
	},
	{
		name: "Constants in capitals",
		role: "number",
		scopes: [
			"constant.other.caps",
		],
	},

	// Written text
	{ name: "Headings", role: "accent", fontStyle: "bold", scopes: ["markup.heading", "entity.name.section", "markup.heading.setext", "punctuation.definition.heading"] },
	{
		name: "Headings, second level",
		role: "call",
		fontStyle: "bold",
		scopes: [
			"heading.2 entity.name.section", "heading.2 punctuation.definition.heading",
		],
	},
	{
		name: "Headings, third level",
		role: "string",
		fontStyle: "bold",
		scopes: [
			"heading.3 entity.name.section", "heading.3 punctuation.definition.heading",
		],
	},
	{
		name: "Headings, deeper levels",
		role: "type",
		fontStyle: "bold",
		scopes: [
			"heading.4 entity.name.section", "heading.4 punctuation.definition.heading", "heading.5 entity.name.section",
			"heading.5 punctuation.definition.heading", "heading.6 entity.name.section", "heading.6 punctuation.definition.heading",
		],
	},
	{
		name: "Inline code",
		role: "number",
		fontStyle: "",
		scopes: [
			"markup.inline.raw", "markup.raw",
		],
	},
	{ name: "Bold", role: "ink", fontStyle: "bold", scopes: ["markup.bold", "strong"] },
	{ name: "Italic", role: "ink", fontStyle: "italic", scopes: ["markup.italic", "emphasis"] },
	{ name: "Underline", fontStyle: "underline", role: "ink", scopes: ["markup.underline"] },
	{ name: "Struck out", fontStyle: "strikethrough", role: "mute", scopes: ["markup.strikethrough"] },
	{ name: "Links", role: "type", fontStyle: "underline", scopes: ["markup.underline.link", "string.other.link.description.markdown markup.underline.link", "constant.other.reference.link"] },
	{ name: "Quotes", role: "comment", fontStyle: "italic", scopes: ["markup.quote"] },
	{ name: "List marks", role: "keyword", scopes: ["meta.separator", "punctuation.definition.list.begin.markdown", "punctuation.definition.quote.begin.markdown", "beginning.punctuation.definition.list", "beginning.punctuation.definition.quote", "meta.separator.markdown"] },
	{ name: "List text", role: "code", scopes: ["markup.list", "markup.list.numbered", "markup.list.unnumbered", "markup.other", "markup.table"] },
	{ name: "Code fences", role: "comment", scopes: ["punctuation.definition.markdown", "fenced_code.block.language", "punctuation.definition.bold", "punctuation.definition.italic", "punctuation.definition.raw", "punctuation.definition.metadata"] },

	// Diffs and logs
	{ name: "Added", role: "ok", scopes: ["markup.inserted", "punctuation.definition.inserted"] },
	{ name: "Removed", role: "danger", scopes: ["markup.deleted", "punctuation.definition.deleted"] },
	{ name: "Changed", role: "change", scopes: ["markup.changed", "punctuation.definition.changed"] },
	{ name: "Ignored and untracked", role: "mute", scopes: ["markup.ignored", "markup.untracked"] },
	{ name: "Diff headers", role: "info", scopes: ["header", "meta.diff.header", "meta.diff.range", "meta.diff.index", "meta.diff.header.from-file", "meta.diff.header.to-file"] },
	{ name: "Log: information", role: "info", scopes: ["token.info-token"] },
	{ name: "Log: warning", role: "warn", scopes: ["token.warn-token"] },
	{ name: "Log: error", role: "danger", scopes: ["token.error-token"] },
	{ name: "Log: debug", role: "func", scopes: ["token.debug-token"] },
];

// What language servers report. Every type and modifier of VS Code is named.
const semantic = {
	comment: "comment", string: "string", regexp: "string", number: "number", keyword: "keyword", operator: "operator",
	namespace: "builtin", type: "type", struct: "type", class: "type", interface: "type", enum: "type", typeParameter: "type",
	function: "call", member: "call", method: "call", macro: "call", decorator: "call",
	variable: "code", parameter: "param", property: "member", event: "member", label: "type", enumMember: "number",
	// Where a function is written it is bold, where it is called it is a tint of carmine
	"function.declaration": { role: "func", bold: true }, "method.declaration": { role: "func", bold: true }, "member.declaration": { role: "func", bold: true },
	// Extra types of single language servers
	newOperator: "keyword", stringLiteral: "string", numberLiteral: "number", customLiteral: "call",
	selfKeyword: "modifier", builtinType: "builtin",
	"*.deprecated": { strikethrough: true },
};

// These name an area of the code and not a word in it. They stay without a rule, so the words inside keep their own colour.
const areas = [
	"meta", "meta.block", "meta.cast", "meta.class", "meta.definition.variable", "meta.definition.variable.name", "meta.export.default", "meta.function",
	"meta.function-call", "meta.jsx.children", "meta.module-reference", "meta.object.member", "meta.output", "meta.preprocessor",
	"meta.return-type", "meta.selector", "meta.structure.dictionary.key.python", "meta.tag", "meta.tag.attributes", "meta.type", "meta.type.annotation",
	"source.regexp", "markup",
];

// A constant or an async function keeps the colour of its kind.
const plainModifiers = ["*.declaration", "*.documentation", "*.static", "*.abstract", "*.modification", "*.async", "*.readonly"];

module.exports = { areas, plainModifiers, rules, semantic };
