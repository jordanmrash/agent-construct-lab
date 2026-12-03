# Getting started with the public ACL tree

## Prerequisites

Use a fresh checkout of this public repository, Node.js and Python 3.11. No tenant, tunnel, signed-in browser or cloud account is required for the included synthetic checks. The CI workflow selects Node.js 20; other versions are not established by that workflow.

## First run

```sh
node examples/evidence-gate/run.js
python scripts/release_check.py
```

The example reports named checks and exits nonzero when an assertion fails. The gate prints a JSON report whose `passed` field covers only the listed checks. It does not deploy adapters, call platform APIs or populate missing operational evidence.

## Inspect the artifacts

Read `release4/agent-construct.schema.json`, then one `*.adapter.json`, then `behavioral-equivalence-matrix.json`. Follow the [contract reference](CONTRACTS.md) to distinguish an intended capability from its mapping and its evidence. A construct is a description; an adapter is a mapping; neither is an installed tool.

## Safe experimentation

Change synthetic evidence in the example, not private operational records. A required failure should prevent the scorer from certifying its fixture even when other criteria pass. A missing result should be reported as a problem. Keep examples in memory or in temporary directories and review all proposed public data before committing.

## What setup does not provide

This checkout does not supply private evidence. Five utilities run from the checkout alone and are executed by the gate; the other five read private inputs from `ACL_WORKSPACE_ROOT` (see the table in the [README](../README.md#what-runs-from-a-fresh-checkout)). Every utility writes under `out/` in the checkout unless `ACL_OUTPUT_DIR` is set, so a run never writes outside the repository by default. See [troubleshooting](TROUBLESHOOTING.md) before treating a missing input as a platform failure.
