# Agent Construct Lab (ACL)

[![Public source and synthetic gate](https://github.com/jordanmrash/agent-construct-lab/actions/workflows/public-depth.yml/badge.svg)](https://github.com/jordanmrash/agent-construct-lab/actions/workflows/public-depth.yml) [![License: MIT](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)

**A reference laboratory for describing an agent once, mapping it to platform adapters, and testing the evidence used to judge compatibility.** The public tree contains Release 4 contracts and evaluation utilities. It does not install a complete workspace agent or establish live behavioral equivalence across platforms.

## See the evidence boundary first

With Node.js installed, run from the repository root:

```sh
node examples/evidence-gate/run.js
```

```text
PASS complete fictional fixture accepted
PASS required failure blocks certification
PASS missing criterion blocks certification
PASS duplicate criterion blocks certification
PASS wrong target blocks certification
SYNTHETIC ONLY: scorer behavior, not live platform certification.
```

The example builds fictional evidence in memory and calls the shipped scoring engine. A complete set is accepted; a required failure, a missing result, a duplicate result and a target mismatch are each refused. Nothing is deployed and no file is written. The point is the difference between a scorer accepting a fixture and a platform earning certification.

## Core ideas

| Term | What it is | Where |
|---|---|---|
| **Construct** | One description of an agent: purpose, capabilities, components, governance, memory and evaluation rules. | `release4/agent-construct.schema.json`, `release4/certified-workspace-agent.construct.json` |
| **Platform adapter** | How one host (Microsoft 365, Claude, ChatGPT, Gemini, an open runtime) maps the construct's filesystem, command and browser needs to its own tools. | `release4/*.adapter.json` |
| **Equivalence matrix** | Ten weighted criteria, all required, that a target must meet; minimum score 95. | `release4/behavioral-equivalence-matrix.json` |
| **Platform evidence** | One result per criterion, each citing evidence. The scorer refuses missing, duplicate, unknown or mistargeted results. | `release4/platform-evidence.schema.json`, `release4/score-platform-evidence.js` |

A construct is a description and an adapter is a mapping; neither is an installed tool. Only evidence scored against the matrix supports a compatibility claim.

## Why this exists

A platform name is not a behavioral guarantee. A portable agent needs a shared description, explicit tool mappings, approval requirements and evidence that the target preserves the intended contract. ACL makes those artifacts inspectable rather than hiding compatibility assumptions in prompts.

## What runs from a fresh checkout

| Utility | Runs publicly | Notes |
|---|---|---|
| `examples/evidence-gate/run.js` | Yes | Synthetic accept/refuse demonstration. |
| `release4/adapter-contract-selftest.js` | Yes | Five targets, unique ids, canonical input contract, tool mappings, governance flags. |
| `release4/scoring-engine-selftest.js` | Yes | Seven scoring cases, including required-failure arithmetic. |
| `release4/validate-claude-certification-kit.js` | Yes | Suite covers every criterion; pending evidence is not promoted to pass. |
| `release4/validate-claude-handoff.js` | Yes | The handoff forbids history shortcuts and premature certification. |
| `baseline-jobframework.js`, `generate-compatibility-manifests.js`, `validate-equivalence-matrix.js`, `assemble-m365-evidence.js`, `assess-claude-evidence-gaps.js` | No | Need private evidence inputs under `ACL_WORKSPACE_ROOT`. |

Every utility writes its results under `out/` in this checkout (gitignored), or under `ACL_OUTPUT_DIR` when set. None defaults to a location outside the repository.

## Start here

- [Getting started](docs/GETTING_STARTED.md): prerequisites, runnable commands and expected boundaries.
- [Architecture](docs/ARCHITECTURE.md): construct, adapter, evidence and scoring responsibilities.
- [Contract reference](docs/CONTRACTS.md): fields and source files to inspect.
- [Evidence and limitations](docs/EVIDENCE_AND_LIMITATIONS.md): what is shipped, what is measured and what is not established.
- [Troubleshooting](docs/TROUBLESHOOTING.md): clean-checkout failures and interpretation errors.
- [Roadmap](docs/ROADMAP.md): proposed next work and acceptance evidence.
- [Release checks](docs/RELEASE_CHECKS.md): repeatable offline gate and blind spots.
- [Example walkthrough](examples/evidence-gate/README.md): accepted and rejected fixtures.

## Repository map

`release4/` contains the schemas, five adapter descriptions, the equivalence matrix, the evidence template, the scoring engine, the Claude certification kit and handoff, and their validators. `release4/paths.js` is the single place input and output locations are resolved. `examples/` holds the synthetic demonstration, `scripts/` the offline gate, and `docs/` the public contracts and boundaries.

## Validation

```sh
python scripts/release_check.py
```

Python 3.11 and Node.js are required. The gate parses source, checks selected disclosure patterns and local links, confirms every utility defaults to this checkout, and runs the five public checks above. CI runs the same gate on Windows and Ubuntu. [Scope and exclusions](docs/RELEASE_CHECKS.md) matter as much as the exit code.

## Relationship to AoR and Helo

[Agent of Record](https://github.com/jordanmrash/agent-of-record) is the operating-foundation reference; ACL focuses on portable constructs and adapter evidence; [Helo](https://github.com/jordanmrash/helo) focuses on isolated memory and procedural lessons. The three are separate projects with separate runtimes. This repository does not inherit either project's private memory, operational evidence or certification status.

## Status

Reference source, not a hosted service or an official platform product. The presence of a file named `certified-workspace-agent.construct.json` is not independently verified certification. See [evidence limits](docs/EVIDENCE_AND_LIMITATIONS.md), [contribution guidance](CONTRIBUTING.md), [change history](CHANGELOG.md), [security](SECURITY.md) and [support](SUPPORT.md).

## License

[MIT](LICENSE).
