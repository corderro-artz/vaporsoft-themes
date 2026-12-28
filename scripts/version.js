#!/usr/bin/env node
// One version for every theme package, held strictly to Semantic Versioning 2.0.0.
//
//   node scripts/version.js           checks that the version is valid, that VS Code and Zed agree on it,
//                                     and that the changelog has a section for it
//   node scripts/version.js v1.1.0    also checks that this tag names that version
//   node scripts/version.js --notes   prints the changelog section, for the GitHub release
const fs = require("node:fs");
const path = require("node:path");

const read = (file) => fs.readFileSync(path.resolve(__dirname, "..", file), "utf8");
const argument = process.argv[2];

// A label may be followed by a number that repeats it, from 2: 1.0.0-beta, then 1.0.0-beta.2.
const VALID = /^(0|[1-9]\d*)\.(0|[1-9]\d*)\.(0|[1-9]\d*)(-(alpha|beta|rc)(\.([2-9]|[1-9]\d+))?)?$/;

const { version } = JSON.parse(read("packages/vscode/package.json"));
const zed = read("packages/zed/extension.toml").match(/^version = "([^"]*)"/m)?.[1];
const section = read("packages/vscode/CHANGELOG.md")
	.split(/^## /m)
	.slice(1)
	.map((text) => text.split(/\r?\n/))
	.find(([title]) => title.trim() === version);
const notes = section?.slice(1).join("\n").trim();

const problems = [];
if (!VALID.test(version)) {
	problems.push(`packages/vscode/package.json: "${version}" is not MAJOR.MINOR.PATCH with an optional -alpha, -beta or -rc, and .2, .3 and so on to repeat one`);
}
if (zed !== version) {
	problems.push(`packages/zed/extension.toml: says ${zed}, but packages/vscode/package.json says ${version}`);
}
if (!notes) {
	problems.push(`packages/vscode/CHANGELOG.md: has no lines under "## ${version}"`);
}
if (argument && argument !== "--notes" && argument !== `v${version}`) {
	problems.push(`the tag is ${argument}, but the version is v${version}`);
}

if (problems.length) {
	for (const problem of problems) {
		console.error(problem);
	}
	process.exit(1);
}
console.log(argument === "--notes" ? notes : `v${version}`);
