# Contributing

## Change a theme

1. Install Node.js 18 or later. Nothing else is needed.
2. Change the sources, not the files in `themes/`: see `packages/vscode/scripts/README.md`. The map for Zed is `packages/zed/scripts/zed-map.mjs`.
3. Take every colour from the design system. A theme has none of its own, and the checks fail on one.
4. Build both packages with the commands in `README.md`. The checks run with the build and name anything that is missing or hard to read.
5. Commit the built themes too. CI builds them again and fails if they differ.

## Try it

- VS Code: open `packages/vscode` and press F5, or pack it with `npx @vscode/vsce package` and install the `.vsix`.
- Zed: run `zed: install dev extension` and pick `packages/zed`.

## Branches and commits

- Small inline fixes are committed straight to `main`.
- Larger work gets a branch named `<type>/<short-description>`, such as `feat/oled-theme` or `fix/cursor-color`, in a git worktree of its own, and reaches `main` through a pull request.
- Commit often, in logical steps, and write the messages as Conventional Commits: `feat(vscode): add an OLED theme`, `fix(zed): keep the cursor visible`.
- **Ask the owner before pushing commits.** Push only once they have approved.
- **Code written by an agent is merged only through a pull request that the owner has reviewed,** apart from small inline fixes. A pull request is merged once CI passes.
- CI itself needs no approval.

## Versions

- [Semantic Versioning 2.0.0](https://semver.org), strictly: `MAJOR.MINOR.PATCH`. The version is `version` in `packages/vscode/package.json`, and `packages/zed/extension.toml` has the same one.
- PATCH is for fixes that change nothing about how it is used. MINOR is for features that break nothing. MAJOR is for breaking changes. Below 1.0 a breaking change raises MINOR instead.
- A version may have a label: `-alpha`, then `-beta`, then `-rc`, then none. A repeated label is numbered from 2: `1.0.0-beta`, then `1.0.0-beta.2`.
- Raise the version in the same commit or pull request as the work, with its lines under `## <version>` in `packages/vscode/CHANGELOG.md`.
- `node scripts/version.js` checks that the version is valid, that both files agree and that the changelog has its section. CI runs it on every pull request.

## Tags and releases

- The owner decides when there is a release. Nobody tags or releases without their word.
- A tag is `v` and the version: `v1.0.0`. There is one for each version, on a commit of `main` that has that version. There are no other tags, also not for documentation or milestones.
- Each tag has one GitHub release with the tag as its title. It is a prerelease if the version has a label.
- Tag the commit on `main` and push the tag. `release.yml` then checks the themes and the tag, publishes the extension to the VS Code Marketplace and makes the release. It stops before publishing if the tag isn't the version of the project files, or isn't on `main`.
- Never use `--no-verify` to get round a hook.
- A published tag is never moved, renamed or deleted, and a release is never deleted.

## Protecting this repository

GitHub enforces these rules. `.github/rulesets/` has them, one file each:

- **main-history.json:** nobody can force-push to `main` or delete it, the owner included.
- **main-pull-request.json:** `main` changes only through a pull request whose `ci` check passed, with 0 approvals needed. The repository's admin may skip this for a small inline fix, and nobody else may.
- **version-tags-kept.json:** a tag that starts with `v` can be made, but nobody can change or delete it, the owner included.
- **version-tags-only.json:** a tag whose name isn't a version can't be made. The file lists every form a version can have, up to `v99.999.999` with labels up to `.99`.

`ci` is the one job of `ci.yml`: the version, the VS Code and Zed themes, whether the committed themes are what the build makes, and whether the extension packs.

Releases are immutable too: the files and the tag of a published release can't be changed. This counts for releases made after it was turned on. GitHub still lets an admin delete a release, so that part is a rule for people.

The files do nothing by themselves. After changing one, change the rule on GitHub as well. To see what is on:

```sh
gh api repos/corderro-artz/vaporsoft-themes/rulesets --jq '.[] | [.id, .name, .enforcement] | @tsv'
gh api repos/corderro-artz/vaporsoft-themes/immutable-releases --jq .enabled
```

To turn on a rule that is missing, to replace one that is there, and to make releases immutable:

```sh
gh api -X POST repos/corderro-artz/vaporsoft-themes/rulesets --input .github/rulesets/<file>
gh api -X PUT repos/corderro-artz/vaporsoft-themes/rulesets/<id> --input .github/rulesets/<file>
gh api -X PUT repos/corderro-artz/vaporsoft-themes/immutable-releases
```

Read the rules back afterwards. Never weaken or switch off one to get something merged, and never try the tag rules out by pushing a tag: one that gets through can't be deleted.
