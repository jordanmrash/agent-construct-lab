# Security

## What this repository contains

Release 4 contracts (JSON schemas, adapter descriptions, an equivalence matrix) and
Node.js evaluation utilities. Nothing here runs a server, opens a network port,
holds credentials or executes host commands. The utilities read files beside them
and write results under `out/` in this checkout, or under `ACL_OUTPUT_DIR` when set.

Some utilities (`assemble-m365-evidence.js`, `assess-claude-evidence-gaps.js`,
`baseline-jobframework.js`) read private evidence from `ACL_WORKSPACE_ROOT`. Point
that variable only at a workspace you are authorized to read, and review the
generated output before sharing it: it can contain paths from that workspace.

## What is deliberately absent

No credentials, tokens, tenant or environment identifiers, tunnel hostnames,
operational logs, client material or firm-internal material. The release gate
(`python scripts/release_check.py`) rejects selected artifact names and disclosure
patterns, but a narrow scanner does not replace manual review.

## Supported versions

Only the current `main` and the latest tagged release are maintained.

## Reporting

Please do not open a public issue for a security problem. Use GitHub's private
vulnerability reporting on this repository. This is a personal project; responses
are best effort.
