'use strict';
// Where Release 4 utilities read private inputs and write their results.
// Defaults stay inside this checkout; no host workspace is ever assumed.
//   ACL_WORKSPACE_ROOT  root holding private evidence inputs (default: repository root)
//   ACL_OUTPUT_DIR      where generated results are written   (default: <repository>/out, gitignored)
const path = require('path');
const REPO = path.resolve(__dirname, '..');
const ROOT = process.env.ACL_WORKSPACE_ROOT || REPO;
const OUT = process.env.ACL_OUTPUT_DIR || path.join(REPO, 'out');
function outDir(name) { return path.join(OUT, name); }
module.exports = { REPO, ROOT, OUT, outDir };
