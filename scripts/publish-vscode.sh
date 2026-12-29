#!/usr/bin/env bash
# Publishes $VSIX to the VS Code Marketplace from the release workflow.
# Trusted publishing comes first: GitHub proves which workflow is running, so no token is stored. The VSCE_PAT secret
# ($MARKETPLACE_TOKEN here) is only the fallback; Microsoft switches such tokens off on 27 January 2027.
set -euo pipefail

vsce() { npx --yes @vscode/vsce@4.1.1 "$@"; }

if vsce publish --oidc --skip-duplicate --packagePath "$VSIX"; then
	exit 0
fi

if [[ -n "${MARKETPLACE_TOKEN:-}" ]]; then
	echo "::warning::Trusted publishing did not work, so the VSCE_PAT token is used. Microsoft switches these tokens off on 27 January 2027."
	export VSCE_PAT="$MARKETPLACE_TOKEN"
	vsce publish --skip-duplicate --packagePath "$VSIX"
else
	echo "::error::Not published. Add a trusted publishing policy for this repository and release.yml at https://marketplace.visualstudio.com/manage, then re-run this job."
	exit 1
fi
