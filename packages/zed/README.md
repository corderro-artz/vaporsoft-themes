# Vaporsoft for Zed

Vaporsoft Dark and Vaporsoft Light, in the colours of the [Vaporsoft design system](https://github.com/vaporsoft-dev/design-system).

```
packages/zed/
  extension.toml           Zed extension manifest
  LICENSE                  MIT
  themes/vaporsoft.json    Both themes. Built, do not edit
  scripts/zed-map.mjs      A role for every key and syntax capture
  scripts/build-theme.mjs  Builds the themes
  scripts/check-theme.mjs  Fails on a missing or unknown key, a colour that is not in the design system, and text that is hard to read
```

## Install

**Local (no publishing):** copy `themes/vaporsoft.json` to

| OS            | Folder                                  |
| ------------- | --------------------------------------- |
| Windows       | `%USERPROFILE%\AppData\Roaming\Zed\themes\` |
| macOS / Linux | `~/.config/zed/themes/`                 |

**Dev extension:** in Zed run `zed: install dev extension` and select the `packages/zed` folder.

Then select the themes in `settings.json`:

```json
{
  "theme": {
    "mode": "system",
    "light": "Vaporsoft Light",
    "dark": "Vaporsoft Dark"
  }
}
```

## Build

```sh
node scripts/build-theme.mjs
node scripts/check-theme.mjs
```

It needs Node 18 or later and no dependencies. `scripts/reference/zed-keys.json` lists the 186 theme keys and 121 syntax captures of Zed's own source; every one has a colour.

## Publishing

Zed extensions are published by a pull request to [zed-industries/extensions](https://github.com/zed-industries/extensions), for the first version and for each update. This one lives in a subdirectory, so its entry there needs `path = "packages/zed"`.
