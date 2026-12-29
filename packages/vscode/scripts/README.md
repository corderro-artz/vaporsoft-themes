# Build scripts

The files in `themes/` are output. A rebuild overwrites them, so change their sources:

| File | What it holds |
| --- | --- |
| `../../../tokens/design-system.json` | The colours of the design system. Refresh with `node scripts/sync-tokens.js <design-system checkout>` |
| `../../../scripts/lib/roles.js` | Which colour of the design system each part of an editor takes (ground, accent, selection), and what Flat, OLED and High Contrast change |
| `workbench.js` | A role for every colour id of VS Code |
| `syntax.js` | A role for every kind of code |
| `variants.js` | The seven themes. Never rename one: its name is in people's settings |

`build-full-themes.js` builds and checks. `validate-theme-coverage.js` only checks, and fails when

- a colour id, scope or token type of VS Code has no colour, or a theme sets an id VS Code does not know;
- a colour is not in the design system;
- text is below 4.5:1 on its ground (7:1 in High Contrast, except six state and terminal colours on white, which the design system has no darker step of).

## When VS Code gets new colours

`reference/` lists what VS Code can style. To refresh `vscode-colors.json`, run this from an extension in the newest VS Code and copy the names under `properties`:

```js
await vscode.workspace.openTextDocument(vscode.Uri.parse("vscode://schemas/workbench-colors"));
```

`vscode://schemas/textmate-colors` and `vscode://schemas/token-styling` give the scopes and token types. The checks then name every id that still needs a role.
