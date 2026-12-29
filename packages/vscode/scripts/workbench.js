// Every colour id of VS Code, given a role from scripts/lib/roles.js ("role" or "role/opacity in %").
// Grouped by the part of the id before the first dot; the group "" holds ids without a dot.
// validate-theme-coverage.js fails when an id of reference/vscode-colors.json is missing here.

const groups = {
	"": {
		foreground: "ink", strongForeground: "ink", disabledForeground: "mute/80", errorForeground: "danger",
		descriptionForeground: "soft", focusBorder: "focus",
	},

	// --- Text, icons and small parts used everywhere ---------------------------------------------
	icon: { foreground: "soft" },
	selection: { background: "selection" },
	textLink: { foreground: "accent", activeForeground: "accent" },
	textSeparator: { foreground: "line" },
	textBlockQuote: { background: "well", border: "accent" },
	textCodeBlock: { background: "well" },
	textPreformat: { foreground: "code", background: "well", border: "line" },
	sash: { hoverBorder: "accent" },
	surface: { background: "panel", foreground: "ink", border: "line" },
	widget: { border: "frame", shadow: "shadow" },
	window: { activeBorder: "frame", inactiveBorder: "line" },
	toolbar: { hoverBackground: "hover", activeBackground: "active", hoverOutline: "none" },
	actionBar: { toggledBackground: "active" },
	progressBar: { background: "accent" },
	badge: { background: "fill", foreground: "on-fill" },
	activityWarningBadge: { background: "warn", foreground: "on-warn" },
	activityErrorBadge: { background: "danger-tint", foreground: "danger" },
	profileBadge: { background: "active", foreground: "ink" },
	profiles: { sashBorder: "line" },
	keybindingLabel: { background: "panel", foreground: "soft", border: "frame", bottomBorder: "frame" },
	keybindingTable: { headerBackground: "side", rowsBackground: "hover" },
	banner: { background: "tint", foreground: "ink", iconForeground: "accent" },
	pickerGroup: { border: "line", foreground: "accent" },
	charts: {
		foreground: "ink", lines: "line", red: "danger", blue: "blue", yellow: "warn", orange: "chart-orange", green: "ok", purple: "violet",
	},
	chart: { line: "accent", axis: "frame", guide: "line" },
	confetti: { color1: "accent", color2: "ink", color3: "string", color4: "type", color5: "change", color6: "slate" },

	scrollbar: { background: "none", shadow: "none" },
	scrollbarSlider: { background: "ink/14", hoverBackground: "ink/24", activeBackground: "ink/36" },

	// --- Buttons and fields ----------------------------------------------------------------------
	button: {
		background: "fill", foreground: "on-fill", hoverBackground: "fill-hover", border: "fill", separator: "on-fill/40",
		secondaryBackground: "panel", secondaryForeground: "ink", secondaryHoverBackground: "neutral-hover", secondaryBorder: "frame",
	},
	checkbox: {
		background: "panel", foreground: "accent", border: "frame", selectBackground: "panel", selectBorder: "accent",
		"disabled.background": "side", "disabled.foreground": "mute",
	},
	radio: {
		activeBackground: "panel", activeForeground: "pick", activeBorder: "accent",
		inactiveBackground: "well", inactiveForeground: "soft", inactiveBorder: "frame", inactiveHoverBackground: "hover",
	},
	dropdown: { background: "panel", foreground: "ink", border: "frame", listBackground: "panel" },
	input: { background: "well", foreground: "ink", border: "frame", placeholderForeground: "mute" },
	inputOption: { activeBackground: "tint", activeBorder: "accent", activeForeground: "accent", hoverBackground: "hover" },
	inputValidation: {
		infoBackground: "info-tint", infoForeground: "ink", infoBorder: "info",
		warningBackground: "warn-tint", warningForeground: "ink", warningBorder: "warn",
		errorBackground: "danger-tint", errorForeground: "ink", errorBorder: "danger",
	},

	// --- Lists, trees and menus: the picked row has carmine text on a wash, and matched letters in it are ink ----
	list: {
		activeSelectionBackground: "active", activeSelectionForeground: "pick", activeSelectionIconForeground: "pick",
		inactiveSelectionBackground: "wash", inactiveSelectionForeground: "pick", inactiveSelectionIconForeground: "pick",
		focusBackground: "active", focusForeground: "pick", focusOutline: "accent", focusAndSelectionOutline: "accent",
		focusHighlightForeground: "ink", inactiveFocusBackground: "wash", inactiveFocusOutline: "frame",
		hoverBackground: "hover", hoverForeground: "ink", highlightForeground: "accent",
		dropBackground: "selection-soft", dropBetweenBackground: "accent",
		deemphasizedForeground: "mute", invalidItemForeground: "danger", errorForeground: "danger", warningForeground: "warn",
		filterMatchBackground: "find-soft", filterMatchBorder: "none",
	},
	listFilterWidget: { background: "panel", outline: "accent", noMatchesOutline: "danger", shadow: "shadow" },
	tree: {
		indentGuidesStroke: "frame", inactiveIndentGuidesStroke: "line", tableColumnsBorder: "line", tableOddRowsBackground: "ink/2",
	},
	menu: {
		background: "panel", foreground: "ink", border: "frame", separatorBackground: "line",
		selectionBackground: "active", selectionForeground: "pick", selectionBorder: "none",
	},
	menubar: { selectionBackground: "hover", selectionForeground: "pick", selectionBorder: "none" },
	quickInput: { background: "panel", foreground: "ink", "list.focusBackground": "active" },
	quickInputTitle: { background: "side" },
	quickInputList: {
		focusBackground: "active", focusForeground: "pick", focusIconForeground: "accent", focusHighlightForeground: "ink",
	},
	editorActionList: { background: "panel", foreground: "ink", focusBackground: "active", focusForeground: "pick" },

	// --- The window: title, activity bar, side bars, panel, status bar ------------------------------
	titleBar: {
		activeBackground: "shell", activeForeground: "ink", inactiveBackground: "shell", inactiveForeground: "soft", border: "edge",
	},
	commandCenter: {
		background: "well", foreground: "soft", border: "frame", activeBackground: "neutral-hover", activeForeground: "ink",
		activeBorder: "ink", inactiveForeground: "mute", inactiveBorder: "line", debuggingBackground: "tint",
	},
	activityBar: {
		background: "side", foreground: "accent", inactiveForeground: "mute", border: "edge", activeBorder: "accent",
		activeBackground: "wash", activeFocusBorder: "accent", dropBorder: "accent",
	},
	activityBarBadge: { background: "fill", foreground: "on-fill" },
	activityBarTop: {
		background: "side", foreground: "accent", inactiveForeground: "mute", activeBorder: "accent", activeBackground: "wash", dropBorder: "accent",
	},
	sideBar: { background: "side", foreground: "ink", border: "edge", dropBackground: "selection-soft" },
	sideBarTitle: { background: "side", foreground: "title", border: "edge", connectedTabsBorder: "edge" },
	sideBarSectionHeader: { background: "side", foreground: "ink", border: "edge" },
	sideBarActivityBarTop: { border: "edge" },
	sideBarStickyScroll: { background: "side", border: "line", shadow: "none" },
	panel: { background: "ground", border: "edge", dropBorder: "accent" },
	panelTitle: {
		activeForeground: "pick", inactiveForeground: "mute", activeBorder: "accent", border: "edge", connectedTabsBorder: "edge",
	},
	panelTitleBadge: { background: "fill", foreground: "on-fill" },
	panelSection: { border: "edge", dropBackground: "selection-soft" },
	panelSectionHeader: { background: "side", foreground: "ink", border: "edge" },
	panelStickyScroll: { background: "ground", border: "line", shadow: "none" },
	panelInput: { border: "frame" },
	outputView: { background: "ground" },
	outputViewStickyScroll: { background: "ground" },
	statusBar: {
		background: "bar", foreground: "on-bar", border: "bar-line", inactiveBackground: "bar", focusBorder: "on-bar",
		debuggingBackground: "mark", debuggingForeground: "on-mark", debuggingBorder: "mark",
		noFolderBackground: "bar", noFolderForeground: "on-bar", noFolderBorder: "bar-line",
	},
	statusBarItem: {
		activeBackground: "on-bar/28", focusBorder: "on-bar", hoverBackground: "on-bar/16", hoverForeground: "on-bar", compactHoverBackground: "on-bar/28",
		prominentBackground: "on-bar/16", prominentForeground: "on-bar", prominentHoverBackground: "on-bar/28", prominentHoverForeground: "on-bar",
		remoteBackground: "mark", remoteForeground: "on-mark", remoteHoverBackground: "on-bar/28", remoteHoverForeground: "on-bar",
		errorBackground: "mark", errorForeground: "on-mark", errorHoverBackground: "on-bar/28", errorHoverForeground: "on-bar",
		warningBackground: "warn", warningForeground: "on-warn", warningHoverBackground: "on-bar/28", warningHoverForeground: "on-bar",
		offlineBackground: "mark", offlineForeground: "on-mark", offlineHoverBackground: "on-bar/28", offlineHoverForeground: "on-bar",
	},

	// The optional newer look of the same areas
	modernUI: { shellBackground: "shell", inactiveShellBackground: "shell" },
	modernActivityBar: {
		background: "side", inactiveBackground: "side", border: "edge", activeBackground: "wash", activeForeground: "accent",
		hoverBackground: "hover", hoverForeground: "ink",
	},
	modernActivityBarItem: { activeBackground: "wash", activeForeground: "accent", hoverBackground: "hover", hoverForeground: "ink" },
	modernSideBar: { background: "side", foreground: "ink", border: "edge" },
	modernPanel: { border: "edge" },
	modernSash: { gripForeground: "frame" },
	modernTab: { activeBackground: "wash", activeForeground: "pick", hoverBackground: "hover", hoverForeground: "ink" },
	modernEditorTab: {
		activeBackground: "ground", activeForeground: "pick", activeActionBackground: "ground",
		activeHoverBackground: "ground", activeHoverActionBackground: "ground",
		inactiveBackground: "chrome", hoverBackground: "neutral-hover", hoverForeground: "ink", hoverActionBackground: "neutral-hover",
		selectedActionBackground: "neutral-hover",
	},

	// --- Editor groups and tabs: the open file sits on the code ground under a carmine line ----------
	editorGroup: {
		border: "edge", dropBackground: "selection-soft", emptyBackground: "ground", focusedEmptyBorder: "accent",
		dropIntoPromptBackground: "panel", dropIntoPromptForeground: "ink", dropIntoPromptBorder: "frame",
	},
	editorGroupHeader: {
		tabsBackground: "chrome", tabsBorder: "edge", noTabsBackground: "chrome", border: "edge", connectedTabsBackground: "chrome",
	},
	editorPane: { background: "ground" },
	sideBySideEditor: { horizontalBorder: "edge", verticalBorder: "edge" },
	tab: {
		activeBackground: "ground", activeForeground: "pick", activeBorder: "none", activeBorderTop: "accent", activeModifiedBorder: "accent",
		inactiveBackground: "chrome", inactiveForeground: "mute", inactiveModifiedBorder: "accent/60",
		selectedBackground: "ground", selectedForeground: "pick", selectedBorderTop: "accent",
		hoverBackground: "neutral-hover", hoverForeground: "ink", hoverBorder: "none",
		border: "edge", divider: "edge", lastPinnedBorder: "frame", dragAndDropBorder: "accent",
		unfocusedActiveBackground: "ground", unfocusedActiveForeground: "soft", unfocusedActiveBorder: "none",
		unfocusedActiveBorderTop: "frame", unfocusedActiveModifiedBorder: "accent/60",
		unfocusedInactiveBackground: "chrome", unfocusedInactiveForeground: "mute", unfocusedInactiveModifiedBorder: "accent/40",
		unfocusedHoverBackground: "neutral-hover", unfocusedHoverForeground: "ink", unfocusedHoverBorder: "none",
	},
	breadcrumb: { background: "ground", foreground: "mute", focusForeground: "pick", activeSelectionForeground: "pick" },
	breadcrumbPicker: { background: "panel" },

	// --- The code itself -------------------------------------------------------------------------
	editor: {
		background: "ground", foreground: "code", border: "edge", compositionBorder: "accent", "placeholder.foreground": "mute",
		selectionBackground: "selection", inactiveSelectionBackground: "selection-soft",
		selectionHighlightBackground: "selection-soft", selectionHighlightBorder: "none",
		wordHighlightBackground: "ink/7", wordHighlightBorder: "none",
		wordHighlightStrongBackground: "selection-soft", wordHighlightStrongBorder: "none",
		wordHighlightTextBackground: "ink/7", wordHighlightTextBorder: "none",
		findMatchBackground: "find", findMatchBorder: "accent",
		findMatchHighlightBackground: "find-soft", findMatchHighlightBorder: "none",
		findRangeHighlightBackground: "wash", findRangeHighlightBorder: "none",
		lineHighlightBackground: "line-wash", lineHighlightBorder: "rule", inactiveLineHighlightBackground: "none",
		rangeHighlightBackground: "ink/6", rangeHighlightBorder: "none",
		symbolHighlightBackground: "find-soft", symbolHighlightBorder: "none",
		hoverHighlightBackground: "wash", linkedEditingBackground: "selection-soft",
		foldBackground: "ink/4", foldPlaceholderForeground: "mute",
		snippetTabstopHighlightBackground: "wash", snippetTabstopHighlightBorder: "none",
		snippetFinalTabstopHighlightBackground: "none", snippetFinalTabstopHighlightBorder: "accent",
		stackFrameHighlightBackground: "warn/24", focusedStackFrameHighlightBackground: "ok/16",
		inlineValuesBackground: "ink/5", inlineValuesForeground: "soft",
	},
	editorCursor: { foreground: "accent", background: "ground" },
	editorMultiCursor: {
		"primary.foreground": "accent", "primary.background": "ground", "secondary.foreground": "soft", "secondary.background": "ground",
	},
	editorLineNumber: { foreground: "comment/80", activeForeground: "accent", dimmedForeground: "comment/50" },
	editorActiveLineNumber: { foreground: "accent" },
	editorIndentGuide: {
		background: "line", activeBackground: "accent/50",
		background1: "line", background2: "line", background3: "line", background4: "line", background5: "line", background6: "line",
		activeBackground1: "accent/50", activeBackground2: "accent/50", activeBackground3: "accent/50",
		activeBackground4: "accent/50", activeBackground5: "accent/50", activeBackground6: "accent/50",
	},
	editorRuler: { foreground: "line" },
	editorWhitespace: { foreground: "mute/45" },
	editorWordWrapIndicator: { foreground: "mute/70" },
	editorCodeLens: { foreground: "comment" },
	editorLink: { activeForeground: "accent" },
	editorLightBulb: { foreground: "warn" },
	editorLightBulbAutoFix: { foreground: "accent" },
	editorLightBulbAi: { foreground: "accent" },
	editorUnnecessaryCode: { border: "none", opacity: "ink/67" },
	editorUnicodeHighlight: { background: "warn-tint", border: "warn" },
	editorGhostText: { foreground: "comment", background: "none", border: "none" },
	editorInlayHint: {
		background: "ink/5", foreground: "quiet", typeBackground: "ink/5", typeForeground: "quiet",
		parameterBackground: "ink/5", parameterForeground: "quiet",
	},
	editorBracketMatch: { background: "ink/8", border: "accent", foreground: "pick" },
	// The outermost pair stays quiet; colour starts where code nests
	editorBracketHighlight: {
		foreground1: "quiet", foreground2: "string", foreground3: "modifier", foreground4: "call", foreground5: "type", foreground6: "mute",
		// Not a warning colour: VS Code also takes "<", ">" and "=>" for lone brackets in some languages
		"unexpectedBracket.foreground": "code",
	},
	editorBracketPairGuide: {
		background1: "none", background2: "none", background3: "none", background4: "none", background5: "none", background6: "none",
		activeBackground1: "quiet/50", activeBackground2: "string/50", activeBackground3: "modifier/50",
		activeBackground4: "call/50", activeBackground5: "type/50", activeBackground6: "mute/50",
	},
	editorError: { foreground: "danger", background: "none", border: "none" },
	editorWarning: { foreground: "warn", background: "none", border: "none" },
	editorInfo: { foreground: "info", background: "none", border: "none" },
	editorHint: { foreground: "slate", border: "none" },
	editorGutter: {
		background: "ground", addedBackground: "ok", modifiedBackground: "change", deletedBackground: "danger",
		addedSecondaryBackground: "ok/50", modifiedSecondaryBackground: "change/50", deletedSecondaryBackground: "danger/50",
		foldingControlForeground: "mute", itemGlyphForeground: "soft", itemBackground: "neutral-hover",
		commentRangeForeground: "frame", commentGlyphForeground: "soft",
		commentUnresolvedGlyphForeground: "accent", commentDraftGlyphForeground: "warn",
	},
	editorOverviewRuler: {
		background: "ground", border: "line", findMatchForeground: "string/80", rangeHighlightForeground: "ink/30",
		selectionHighlightForeground: "accent/50", wordHighlightForeground: "ink/30", wordHighlightStrongForeground: "accent/50",
		wordHighlightTextForeground: "ink/30", bracketMatchForeground: "accent",
		addedForeground: "ok/70", modifiedForeground: "change/70", deletedForeground: "danger/70",
		errorForeground: "danger", warningForeground: "warn", infoForeground: "info",
		currentContentForeground: "ok", incomingContentForeground: "blue", commonContentForeground: "mute",
		commentForeground: "frame", commentUnresolvedForeground: "accent", commentDraftForeground: "warn", agentFeedbackForeground: "info",
		inlineChatInserted: "ok/60", inlineChatRemoved: "danger/60",
	},
	editorStickyScroll: { background: "ground", border: "line", shadow: "none" },
	editorStickyScrollGutter: { background: "ground" },
	editorStickyScrollHover: { background: "neutral-hover" },

	minimap: {
		background: "ground", foregroundOpacity: "ink/80", findMatchHighlight: "string/80", selectionHighlight: "accent/40",
		selectionOccurrenceHighlight: "ink/30", errorHighlight: "danger", warningHighlight: "warn", infoHighlight: "info",
		chatEditHighlight: "info/50",
	},
	minimapSlider: { background: "ink/8", hoverBackground: "ink/14", activeBackground: "ink/20" },
	minimapGutter: { addedBackground: "ok", modifiedBackground: "change", deletedBackground: "danger" },
	editorMinimap: { inlineChatInserted: "ok/50" },

	// --- Boxes that open over the code -------------------------------------------------------------
	editorWidget: { background: "panel", foreground: "ink", border: "frame", resizeBorder: "accent" },
	editorHoverWidget: {
		background: "panel", foreground: "ink", border: "frame", highlightForeground: "accent", linkForeground: "accent", statusBarBackground: "side",
	},
	editorSuggestWidget: {
		background: "panel", foreground: "ink", border: "frame", highlightForeground: "accent", focusHighlightForeground: "ink",
		selectedBackground: "active", selectedForeground: "pick", selectedIconForeground: "accent", focusOutline: "none",
	},
	editorSuggestWidgetStatus: { foreground: "mute" },
	simpleFindWidget: { sashBorder: "line" },
	editorMarkerNavigation: { background: "panel" },
	editorMarkerNavigationError: { background: "danger", headerBackground: "danger-tint" },
	editorMarkerNavigationWarning: { background: "warn", headerBackground: "warn-tint" },
	editorMarkerNavigationInfo: { background: "info", headerBackground: "info-tint" },
	peekView: { border: "accent" },
	peekViewTitle: { background: "chrome" },
	peekViewTitleLabel: { foreground: "ink" },
	peekViewTitleDescription: { foreground: "mute" },
	peekViewEditor: { background: "well", matchHighlightBackground: "find", matchHighlightBorder: "none" },
	peekViewEditorGutter: { background: "well" },
	peekViewEditorStickyScroll: { background: "well" },
	peekViewEditorStickyScrollGutter: { background: "well" },
	peekViewResult: {
		background: "side", fileForeground: "ink", lineForeground: "soft", matchHighlightBackground: "find",
		selectionBackground: "active", selectionForeground: "pick",
	},
	editorCommentsWidget: {
		resolvedBorder: "frame", unresolvedBorder: "accent", rangeBackground: "wash", rangeActiveBackground: "selection-soft",
		rangeBorder: "frame", replyInputBackground: "well",
	},
	commentsView: { resolvedIcon: "mute", unresolvedIcon: "accent" },

	// --- Diffs and merges ----------------------------------------------------------------------------
	diffEditor: {
		insertedTextBackground: "ok/22", insertedTextBorder: "none", insertedLineBackground: "ok/9",
		removedTextBackground: "danger/22", removedTextBorder: "none", removedLineBackground: "danger/9",
		border: "edge", diagonalFill: "line", "move.border": "info/60", "moveActive.border": "info",
		unchangedRegionBackground: "side", unchangedRegionForeground: "mute", unchangedRegionShadow: "none", unchangedCodeBackground: "ink/3",
	},
	diffEditorGutter: { insertedLineBackground: "ok/16", removedLineBackground: "danger/16" },
	diffEditorOverview: { insertedForeground: "ok/70", removedForeground: "danger/70" },
	multiDiffEditor: { background: "ground", headerBackground: "chrome", border: "edge" },
	merge: {
		currentHeaderBackground: "ok/34", currentContentBackground: "ok/12", incomingHeaderBackground: "blue/34",
		incomingContentBackground: "blue/12", commonHeaderBackground: "mute/34", commonContentBackground: "mute/12", border: "line",
	},
	mergeEditor: {
		"change.background": "ok/12", "change.word.background": "ok/26", "changeBase.background": "danger/12", "changeBase.word.background": "danger/26",
		"conflict.unhandledUnfocused.border": "warn/50", "conflict.unhandledFocused.border": "warn",
		"conflict.handledUnfocused.border": "mute/50", "conflict.handledFocused.border": "mute",
		"conflict.unhandled.minimapOverViewRuler": "warn", "conflict.handled.minimapOverViewRuler": "ok",
		"conflict.input1.background": "ok/16", "conflict.input2.background": "blue/16", "conflictingLines.background": "warn/20",
	},

	// --- Source control --------------------------------------------------------------------------------
	gitDecoration: {
		addedResourceForeground: "ok", untrackedResourceForeground: "ok", modifiedResourceForeground: "change", stageModifiedResourceForeground: "change",
		renamedResourceForeground: "string", deletedResourceForeground: "danger", stageDeletedResourceForeground: "danger",
		conflictingResourceForeground: "warn", ignoredResourceForeground: "mute/70", submoduleResourceForeground: "soft",
	},
	git: { "blame.editorDecorationForeground": "comment" },
	scmGraph: {
		foreground1: "accent", foreground2: "string", foreground3: "call", foreground4: "type", foreground5: "ok",
		historyItemRefColor: "accent", historyItemRemoteRefColor: "string", historyItemBaseRefColor: "mute",
		historyItemHoverLabelForeground: "ground", historyItemHoverDefaultLabelForeground: "ink", historyItemHoverDefaultLabelBackground: "active",
		historyItemHoverAdditionsForeground: "ok", historyItemHoverDeletionsForeground: "danger",
	},

	// --- Terminal ----------------------------------------------------------------------------------------
	terminal: {
		background: "ground", foreground: "code", border: "edge", dropBackground: "selection-soft",
		selectionBackground: "selection", inactiveSelectionBackground: "selection-soft",
		findMatchBackground: "find", findMatchBorder: "accent", findMatchHighlightBackground: "find-soft", findMatchHighlightBorder: "none",
		hoverHighlightBackground: "wash", initialHintForeground: "mute", "tab.activeBorder": "accent",
		ansiBlack: "ansi-black", ansiRed: "ansi-red", ansiGreen: "ansi-green", ansiYellow: "ansi-yellow",
		ansiBlue: "ansi-blue", ansiMagenta: "ansi-magenta", ansiCyan: "ansi-cyan", ansiWhite: "ansi-white",
		ansiBrightBlack: "ansi-bright-black", ansiBrightRed: "ansi-bright-red", ansiBrightGreen: "ansi-bright-green", ansiBrightYellow: "ansi-bright-yellow",
		ansiBrightBlue: "ansi-bright-blue", ansiBrightMagenta: "ansi-bright-magenta", ansiBrightCyan: "ansi-bright-cyan", ansiBrightWhite: "ansi-bright-white",
	},
	terminalCursor: { foreground: "accent", background: "ground" },
	terminalCommandDecoration: { defaultBackground: "frame", successBackground: "ok", errorBackground: "danger" },
	terminalCommandGuide: { foreground: "frame" },
	terminalOverviewRuler: { border: "line", cursorForeground: "accent", findMatchForeground: "string/80" },
	terminalStickyScroll: { background: "ground", border: "line" },
	terminalStickyScrollHover: { background: "neutral-hover" },
	terminalSymbolIcon: {
		aliasForeground: "string", argumentForeground: "string", branchForeground: "accent", commitForeground: "number", fileForeground: "soft",
		flagForeground: "type", folderForeground: "soft", inlineSuggestionForeground: "comment", methodForeground: "call", optionForeground: "attribute",
		optionValueForeground: "string", pullRequestForeground: "ok", pullRequestDoneForeground: "violet", remoteForeground: "info",
		stashForeground: "delim", symbolText: "ink", symbolicLinkFileForeground: "teal", symbolicLinkFolderForeground: "teal", tagForeground: "number",
	},

	// --- Symbols: the colours they have in the code -----------------------------------------------------
	symbolIcon: {
		arrayForeground: "number", booleanForeground: "number", classForeground: "type", colorForeground: "number", constantForeground: "number",
		constructorForeground: "call", enumeratorForeground: "type", enumeratorMemberForeground: "number", eventForeground: "number",
		fieldForeground: "attribute", fileForeground: "soft", folderForeground: "soft", functionForeground: "call", interfaceForeground: "type",
		keyForeground: "type", keywordForeground: "keyword", methodForeground: "call", moduleForeground: "builtin", namespaceForeground: "builtin",
		nullForeground: "number", numberForeground: "number", objectForeground: "type", operatorForeground: "operator", packageForeground: "builtin",
		propertyForeground: "attribute", referenceForeground: "info", snippetForeground: "soft", stringForeground: "string", structForeground: "type",
		textForeground: "soft", typeParameterForeground: "builtin", unitForeground: "delim", variableForeground: "param",
	},

	// --- Debugging ----------------------------------------------------------------------------------------
	debugToolBar: { background: "panel", border: "frame" },
	debugIcon: {
		breakpointForeground: "danger", breakpointDisabledForeground: "mute", breakpointUnverifiedForeground: "mute",
		breakpointCurrentStackframeForeground: "warn", breakpointStackframeForeground: "ok",
		startForeground: "ok", continueForeground: "info", pauseForeground: "info", stopForeground: "danger", disconnectForeground: "danger",
		restartForeground: "ok", stepOverForeground: "info", stepIntoForeground: "info", stepOutForeground: "info", stepBackForeground: "info",
	},
	debugExceptionWidget: { background: "danger-tint", border: "danger" },
	debugTokenExpression: {
		name: "attribute", type: "builtin", value: "code", string: "string", boolean: "number", number: "number", error: "danger",
	},
	debugView: {
		exceptionLabelBackground: "danger-tint", exceptionLabelForeground: "danger", stateLabelBackground: "active", stateLabelForeground: "ink",
		valueChangedHighlight: "info",
	},
	debugConsole: { infoForeground: "info", warningForeground: "warn", errorForeground: "danger", sourceForeground: "comment" },
	debugConsoleInputIcon: { foreground: "accent" },
	ports: { iconRunningProcessForeground: "ok" },

	// --- Tests ----------------------------------------------------------------------------------------------
	testing: {
		iconPassed: "ok", iconFailed: "danger", iconErrored: "danger", iconQueued: "warn", iconSkipped: "mute", iconUnset: "mute", runAction: "ok",
		"iconPassed.retired": "ok/60", "iconFailed.retired": "danger/60", "iconErrored.retired": "danger/60", "iconQueued.retired": "warn/60",
		"iconSkipped.retired": "mute/60", "iconUnset.retired": "mute/60",
		peekBorder: "danger", peekHeaderBackground: "danger-tint", messagePeekBorder: "info", messagePeekHeaderBackground: "info-tint",
		"message.error.lineBackground": "danger/9", "message.error.badgeBackground": "danger-tint", "message.error.badgeBorder": "danger",
		"message.error.badgeForeground": "danger", "message.info.lineBackground": "none", "message.info.decorationForeground": "comment",
		coveredBackground: "ok/12", coveredBorder: "ok/30", coveredGutterBackground: "ok/40", coveredMinimapBackground: "ok/40",
		uncoveredBackground: "danger/12", uncoveredBorder: "danger/30", uncoveredGutterBackground: "danger/40",
		uncoveredMinimapBackground: "danger/40", uncoveredBranchBackground: "danger/26",
		coverCountBadgeBackground: "active", coverCountBadgeForeground: "ink",
	},

	// --- Problems and notices ----------------------------------------------------------------------------------
	problemsErrorIcon: { foreground: "danger" },
	problemsWarningIcon: { foreground: "warn" },
	problemsInfoIcon: { foreground: "info" },
	notificationCenter: { border: "frame" },
	notificationCenterHeader: { background: "side", foreground: "ink" },
	notificationToast: { border: "frame" },
	notifications: { background: "panel", foreground: "ink", border: "line" },
	notificationLink: { foreground: "accent" },
	notificationsErrorIcon: { foreground: "danger" },
	notificationsWarningIcon: { foreground: "warn" },
	notificationsInfoIcon: { foreground: "info" },
	markdownAlert: {
		"note.foreground": "info", "tip.foreground": "ok", "important.foreground": "accent", "warning.foreground": "warn", "caution.foreground": "danger",
	},

	// --- Search, settings, extensions, welcome page --------------------------------------------------------------
	search: { resultsInfoForeground: "mute" },
	searchEditor: { findMatchBackground: "find-soft", findMatchBorder: "none", textInputBorder: "frame" },
	settings: {
		headerForeground: "ink", settingsHeaderHoverForeground: "soft", headerBorder: "line", sashBorder: "line", modifiedItemIndicator: "accent",
		rowHoverBackground: "hover", focusedRowBackground: "wash", focusedRowBorder: "accent",
		dropdownBackground: "panel", dropdownForeground: "ink", dropdownBorder: "frame", dropdownListBorder: "frame",
		checkboxBackground: "panel", checkboxForeground: "accent", checkboxBorder: "frame",
		textInputBackground: "well", textInputForeground: "ink", textInputBorder: "frame",
		numberInputBackground: "well", numberInputForeground: "ink", numberInputBorder: "frame",
	},
	extensionButton: {
		background: "panel", foreground: "ink", hoverBackground: "neutral-hover", border: "frame", separator: "frame",
		prominentBackground: "fill", prominentForeground: "on-fill", prominentHoverBackground: "fill-hover",
	},
	extensionBadge: { remoteBackground: "fill", remoteForeground: "on-fill" },
	extensionIcon: {
		starForeground: "warn", verifiedForeground: "info", preReleaseForeground: "warn", sponsorForeground: "accent", privateForeground: "mute",
	},
	mcpIcon: { starForeground: "warn" },
	welcomePage: {
		background: "ground", tileBackground: "panel", tileHoverBackground: "neutral-hover", tileBorder: "frame",
		"progress.background": "well", "progress.foreground": "accent",
	},
	walkThrough: { embeddedEditorBackground: "well" },
	walkthrough: { "stepTitle.foreground": "ink" },
	browser: { border: "frame" },

	// --- Notebooks ------------------------------------------------------------------------------------------------
	notebook: {
		editorBackground: "ground", cellEditorBackground: "well", cellBorderColor: "line", cellHoverBackground: "ink/2", cellInsertionIndicator: "accent",
		cellStatusBarItemHoverBackground: "hover", cellToolbarSeparator: "line", focusedCellBackground: "ink/2", focusedCellBorder: "accent",
		focusedEditorBorder: "accent", inactiveFocusedCellBorder: "frame", inactiveSelectedCellBorder: "frame",
		selectedCellBackground: "wash", selectedCellBorder: "frame", symbolHighlightBackground: "find-soft",
		outputContainerBackgroundColor: "none", outputContainerBorderColor: "line",
	},
	notebookScrollbarSlider: { background: "ink/14", hoverBackground: "ink/24", activeBackground: "ink/36" },
	notebookStatusSuccessIcon: { foreground: "ok" },
	notebookStatusErrorIcon: { foreground: "danger" },
	notebookStatusRunningIcon: { foreground: "info" },
	notebookEditorOverviewRuler: { runningCellForeground: "info" },
	interactive: { activeCodeBorder: "accent", inactiveCodeBorder: "line" },

	// --- Chat and agents ---------------------------------------------------------------------------------------------
	chat: {
		requestBackground: "well", requestBorder: "line", requestBubbleBackground: "wash", requestBubbleHoverBackground: "active", requestCodeBorder: "line",
		avatarBackground: "well", avatarForeground: "accent", slashCommandBackground: "tint", slashCommandForeground: "accent",
		editedFileForeground: "info", linesAddedForeground: "ok", linesRemovedForeground: "danger", checkpointSeparator: "mute",
		findMatchBackground: "find", findMatchHighlightBackground: "find-soft", mcpCompatibilityWarningForeground: "warn",
		statusBackground: "well", thinkingShimmer: "ink", dictationActiveMicGlow: "accent",
		inputWorkingBorderColor1: "accent", inputWorkingBorderColor2: "accent", inputWorkingBorderColor3: "accent",
		voiceGlowBaseColor: "accent", voiceListeningGlow: "accent", voiceSpeakingGlow: "accent",
		fusionBadgeGradientStart: "accent", fusionBadgeGradientEnd: "string",
		"sessionStateIndicator.inProgressBorder": "info", "sessionStateIndicator.needsInputBorder": "warn", "sessionStateIndicator.unvisitedBorder": "accent",
		workingProgressStableIconForeground: "info", workingProgressInsidersIconForeground: "ok",
	},
	inlineChat: { background: "panel", foreground: "ink", border: "frame", shadow: "shadow" },
	inlineChatInput: { background: "well", border: "frame", focusBorder: "accent", placeholderForeground: "mute" },
	inlineChatDiff: { inserted: "ok/16", removed: "danger/16" },
	inlineEdit: {
		originalBackground: "danger/6", originalBorder: "danger/40", originalChangedLineBackground: "danger/10", originalChangedTextBackground: "danger/22",
		modifiedBackground: "ok/6", modifiedBorder: "ok/40", modifiedChangedLineBackground: "ok/10", modifiedChangedTextBackground: "ok/22",
		tabWillAcceptModifiedBorder: "ok", tabWillAcceptOriginalBorder: "danger",
		"gutterIndicator.background": "wash",
		"gutterIndicator.primaryBackground": "fill", "gutterIndicator.primaryForeground": "on-fill", "gutterIndicator.primaryBorder": "fill",
		"gutterIndicator.secondaryBackground": "panel", "gutterIndicator.secondaryForeground": "ink", "gutterIndicator.secondaryBorder": "frame",
		"gutterIndicator.successfulBackground": "ok-tint", "gutterIndicator.successfulForeground": "ok", "gutterIndicator.successfulBorder": "ok",
	},
	agentStatusIndicator: { background: "wash" },
	agentSessionReadIndicator: { foreground: "mute" },
	agentSessionNeedsInput: { foreground: "warn" },
	agentSessionSelectedBadge: { border: "frame" },
	agentSessionSelectedUnfocusedBadge: { border: "line" },
	agentFeedbackInputWidget: { border: "frame" },
	agentFeedbackEditorWidget: { background: "panel", border: "frame" },
	activeSessionView: { background: "ground", foreground: "ink" },
	inactiveSessionView: { background: "side", foreground: "soft" },
	agents: { background: "side" },
	agentsPanel: { background: "ground", foreground: "ink", border: "frame" },
	agentsDetail: { background: "panel" },
	agentsCard: { border: "frame" },
	agentsBottomPanel: { border: "edge" },
	agentsActivityBar: { background: "side", border: "edge" },
	agentsGradient: { tintColor: "side" },
	agentsBadge: { background: "fill", foreground: "on-fill" },
	agentsUnreadBadge: { background: "fill", foreground: "on-fill" },
	agentsChatInput: { background: "well", foreground: "ink", border: "frame", focusBorder: "accent", placeholderForeground: "mute" },
	agentsNewSessionButton: { background: "panel", foreground: "ink", border: "frame", hoverBackground: "neutral-hover" },
	agentsUpdateButton: { downloadedBackground: "ok-tint", downloadingBackground: "info-tint" },
	agentsCIBanner: {
		border: "danger", iconForeground: "danger", buttonBackground: "fill", buttonForeground: "on-fill", buttonHoverBackground: "fill-hover",
	},
	agentsVoice: { speakingBackground: "tint", speakingForeground: "accent" },
	agentsWindowGraphic: { orange: "chart-orange" },
};

// Left to VS Code on purpose. validate-theme-coverage.js accepts exactly these, and only in these variants.
const leftOut = {
	contrastBorder: { why: "Setting it draws an extra outline around every part of the window.", except: "contrast" },
	contrastActiveBorder: { why: "Setting it draws an extra dashed outline around every active item.", except: "contrast" },
	"editor.selectionForeground": { why: "Setting it repaints selected code in one colour.", except: "contrast" },
	"editor.findMatchForeground": { why: "Setting it repaints found code in one colour.", except: "contrast" },
	"editor.findMatchHighlightForeground": { why: "Setting it repaints found code in one colour.", except: "contrast" },
	"terminal.selectionForeground": { why: "Setting it repaints selected terminal text in one colour.", except: "contrast" },
};

// VS Code has its own values for these in high contrast (black on a dark wash, for one), so they are set there.
const contrastOnly = {
	contrastBorder: "frame",
	contrastActiveBorder: "accent",
	"editor.selectionForeground": "ink",
	"editor.findMatchForeground": "ink",
	"editor.findMatchHighlightForeground": "ink",
	"terminal.selectionForeground": "ink",
};

const workbench = Object.fromEntries(
	Object.entries(groups).flatMap(([group, ids]) => Object.entries(ids).map(([id, role]) => [group ? `${group}.${id}` : id, role])),
);

module.exports = { contrastOnly, leftOut, workbench };
