# Troubleshooting

## Adapter self-test cannot find its files

Run the current public checkout. The test resolves Release 4 beside its own script, avoiding the older private-workspace assumption. A missing adapter file remains a real checkout problem; do not create a fake adapter to obtain a pass.

## JavaScript checks cannot start

Verify Node.js is available in the current shell. Python alone cannot execute the JavaScript checks. The gate reports subprocess failures rather than treating an unavailable runtime as success.

## JSON parses but a schema consumer refuses it

Parsing establishes valid JSON syntax only. The published schema metadata contains sanitized URL placeholders. Full schema validation and metadata normalization are not part of this gate.

## A fixture passes but the platform is untested

That is expected. The example measures scorer behavior with fictional result records. It makes no platform calls. Obtain independently verified target evidence before claiming operated support.

## Another utility asks for private workspace inputs

Five utilities need private evidence and read it from `ACL_WORKSPACE_ROOT`; without it they stop with a missing-input error. That is expected on a public checkout. Do not point the variable at production data merely to satisfy a directory layout.

## Where did the results go?

Under `out/` in the checkout, one folder per utility, or under `ACL_OUTPUT_DIR` when it is set. The release gate uses a temporary folder instead, so running it leaves the checkout unchanged.

## Disclosure or link check fails

Review the named file. Remove private material rather than weakening the scanner to publish it. For local links, check filename case and target existence; the gate does not verify anchors or external URLs.
