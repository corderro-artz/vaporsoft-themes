# Vaporsoft themes

The [Vaporsoft design system](https://github.com/vaporsoft-dev/design-system) for code editors.

| Package | Themes |
| --- | --- |
| `packages/vscode` | VS Code: Light and Dark, each also in Flat and High Contrast, and OLED |
| `packages/zed` | Zed: Light and Dark |
| `packages/neovim` | Neovim: status line colours only, still on the 1.0.0 palette |
| `packages/sublime`, `packages/sublime-text` | Sublime Text: early drafts, still on the 1.0.0 palette |

VS Code and Zed are built from `tokens/design-system.json`, a copy of the design system's colours. They have no colours of their own, and the checks fail on one. `palette.json` is the brand palette of the website.

## Build

Needs Node 18 or later and no dependencies.

```sh
node packages/vscode/scripts/build-full-themes.js
node packages/zed/scripts/build-theme.mjs
node packages/zed/scripts/check-theme.mjs
```

## Release

`CONTRIBUTING.md` has the rules for versions, tags and releases. In short: raise the version with its changelog section in the pull request of the change, then tag that commit of `main` with `v<version>` and push the tag. The release workflow does the rest. A version with a label becomes a GitHub pre-release only, because the Marketplace takes none.

Publishing needs a trusted publishing policy, set once on the [Marketplace's publisher page](https://marketplace.visualstudio.com/manage): owner `vaporsoft-dev`, repository `vaporsoft-themes`, workflow `release.yml`, no environment.

Zed has no publishing from here. Its extensions are added and updated by a pull request to [zed-industries/extensions](https://github.com/zed-industries/extensions), with `path = "packages/zed"`.
