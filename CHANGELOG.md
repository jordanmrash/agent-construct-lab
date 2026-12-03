# Changelog

## 0.1.0 - 2026-12-03

First tagged release of the public tree.

- MIT license.
- Release 4 utilities resolve inputs and outputs through `release4/paths.js`. Results go to `out/` in the checkout, or `ACL_OUTPUT_DIR`; private inputs come from `ACL_WORKSPACE_ROOT`. The previous default could write into a host workspace when a host-specific variable was set.
- The release gate now runs the Claude certification-kit and handoff validators, writes their output to a temporary folder, and fails if a utility defaults to a host workspace.
- Public documentation: getting started, architecture, contracts, evidence and limitations, troubleshooting, roadmap and release checks; a runnable synthetic evidence-gate example; CI on Windows and Ubuntu.
- Repository metadata written for ACL: security policy, code owners, issue routing and line-ending rules. Dependabot now watches only GitHub Actions; the npm entry pointed at a manifest the public tree does not have, and failed every week.
- Removed the empty `CoworkConfig/` and `Startup/` placeholder folders.
