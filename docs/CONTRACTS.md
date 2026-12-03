# Contract reference

## Construct: agent-construct.schema.json

The schema requires `schema_version`, `id`, `name`, `purpose`, `capabilities`, `components`, `governance`, `memory`, `evaluation` and `targets`. The declared version is 1.0.0. Governance contains approval policy, prohibited actions, evidence requirement and rollback requirement. Memory contains durable-memory, incident-learning and promotion-review flags. Evaluation contains a shared-suite identifier and a minimum score.

These fields describe the intended construct. The public gate parses JSON but does not perform full JSON Schema validation. Schema metadata in the published tree includes sanitized URL placeholders; a generic schema resolver may need separately reviewed metadata repair before use.

## Adapter: platform-adapter.schema.json and *.adapter.json

The adapter self-test checks the five target set, unique adapter identifiers, canonical `input_contract`, filesystem/command/browser mapping presence, and required validation flags. Those checks are structural contract checks, not a handshake with any host. Inspect the schema and each adapter before relying on a mapping.

## Evidence: platform-evidence.schema.json

The scoring example uses `construct_id`, `target` and `results`. Each result has `criterion_id`, `status` and an evidence list. The matrix is the source for criterion identifiers. Inventing an identifier, omitting a criterion or repeating one is not equivalent to supplying valid evidence.

## Scoring: score-platform-evidence.js

The public example imports `score(matrix, evidence)`. It reads the shipped matrix, constructs fictional result records and checks the returned `certified` decision and problem handling. The scoring regression suite additionally checks a complete fixture and required-failure arithmetic. Neither test establishes authenticity or sufficiency of real-world evidence.

## Other utilities

The Claude certification kit and handoff validators run from the checkout and are executed by the gate. Component baselining, compatibility-manifest generation, equivalence validation, Microsoft 365 evidence assembly and the Claude evidence-gap assessment read private inputs from `ACL_WORKSPACE_ROOT` and are not executed by the gate. All utilities resolve locations through `release4/paths.js` and write under `out/` or `ACL_OUTPUT_DIR`. Do not infer the operational readiness of the private-input utilities from syntax checks.
