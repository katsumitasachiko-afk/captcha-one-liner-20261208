# Local verification

Verified on 2026-12-08 using **Node.js v22.23.5**, its built-in TypeScript
support, and the standard library. `node main.ts` works directly, without a
transpiler, dependencies, or type-stripping flags.

## Exact artifact

```text
Please select all traffic lights. Your third attempt has been forwarded to whoever issued your driver's license.
```

The code-block formatting is not part of the artifact. Both source `entry.txt`
and generated `/output/entry.txt` contain exactly the text above without a
trailing newline.

| Measurement | Observed value |
| --- | --- |
| Unicode code points (`Array.from(text).length`) | **112** |
| UTF-16 code units | **112** |
| UTF-8 bytes | **112** |
| Line breaks | **0** |
| Trailing newline | **Absent** |
| UTF-8 byte-order mark | **Absent** |
| Blank or whitespace-only | **No** |
| Gate: UTF-8, nonblank, 1–200 characters | **PASS** |
| Source matches both generated artifacts | **PASS** |
| Two generated artifacts match byte for byte | **PASS** |

Artifact SHA-256:

```text
c1349250b029fe3fd83e27fb04cd55a80f640a1f02749bebdcf21002dda6d6dd
```

## Actual runs from different working directories

The environment's default `node` was v24.22.1. The verification explicitly used
the existing Node 22 executable at
`/home/hatch/.npm/_npx/e5e7bdc4f892e393/node_modules/node/bin/node`.

An initial run inherited the workspace's proxy environment and returned exit 0
with an `UNDICI-EHPA` experimental proxy-agent warning on stderr. The verification
wrapper's extra empty-stderr assertion therefore failed before comparison. The
successful pair below used only `PATH` and `LANG`, matching the program's lack
of environment dependencies; no warnings were suppressed and the entry code
needed no changes.

A verification wrapper spawned the following two commands sequentially, read
`/output/entry.txt` immediately after each, retained both Buffers in memory, and
compared them with `Buffer.equals`. It decoded UTF-8 with `fatal: true`, counted
Unicode code points and bytes, checked the gate and absence of line breaks or a
BOM, and compared each output to the source file. Its actual output was:

```text
Runtime: v22.23.5
Node executable: /home/hatch/.npm/_npx/e5e7bdc4f892e393/node_modules/node/bin/node

Run 1
Working directory: /home/hatch/workspace/makefun/captcha-one-liner-20261208
$ node main.ts
Exit status: 0
stdout: ""
stderr: ""
Characters: 112
UTF-8 bytes: 112
SHA-256: c1349250b029fe3fd83e27fb04cd55a80f640a1f02749bebdcf21002dda6d6dd
Artifact: Please select all traffic lights. Your third attempt has been forwarded to whoever issued your driver's license.

Run 2
Working directory: /tmp/opencode
$ node /home/hatch/workspace/makefun/captcha-one-liner-20261208/main.ts
Exit status: 0
stdout: ""
stderr: ""
Characters: 112
UTF-8 bytes: 112
SHA-256: c1349250b029fe3fd83e27fb04cd55a80f640a1f02749bebdcf21002dda6d6dd
Artifact: Please select all traffic lights. Your third attempt has been forwarded to whoever issued your driver's license.

Byte-for-byte comparison: PASS
Source equals both artifacts: PASS
Valid UTF-8, 1-200 characters, nonblank, single line, no BOM, no trailing newline: PASS
Research contains 12 distinct quoted rival submission IDs: PASS
Owner metadata and existing MIT license unchanged: PASS
```

The local `/output` directory is shared by other bounty tasks. A later spot
check found another task's artifact there, so the successful two-run comparison
was repeated and this entry regenerated. Inspect the output immediately after
running this program; the repository's fixed `entry.txt` remains the durable
source of the artifact.

## Repeat the comparison

Run from the repository with Node 22 on `PATH`. This recipe uses a clean child
environment, runs the actual program from two directories, and compares the
artifact immediately after each run:

```sh
node - <<'NODE'
const assert = require("node:assert/strict");
const { spawnSync } = require("node:child_process");
const { createHash } = require("node:crypto");
const { readFileSync } = require("node:fs");
const { dirname, join } = require("node:path");

const root = process.cwd();
const source = readFileSync(join(root, "entry.txt"));
const env = { PATH: `${dirname(process.execPath)}:/usr/bin:/bin`, LANG: "C.UTF-8" };
const artifacts = [];
assert.equal(process.versions.node.split(".")[0], "22");

for (const [cwd, argument] of [[root, "main.ts"], ["/tmp/opencode", join(root, "main.ts")]]) {
  const run = spawnSync(process.execPath, [argument], { cwd, env, encoding: "utf8", timeout: 60000 });
  if (run.error) throw run.error;
  assert.equal(run.status, 0);
  assert.equal(run.stdout, "");
  assert.equal(run.stderr, "");
  const bytes = readFileSync("/output/entry.txt");
  const text = new TextDecoder("utf-8", { fatal: true }).decode(bytes);
  assert(text.trim());
  assert.equal(Array.from(text).length, 112);
  assert.equal(text.length, 112);
  assert.equal(bytes.length, 112);
  assert(!/[\r\n\u0085\u2028\u2029]/.test(text));
  assert(!bytes.subarray(0, 3).equals(Buffer.from([0xef, 0xbb, 0xbf])));
  assert(bytes.equals(source));
  const digest = createHash("sha256").update(bytes).digest("hex");
  assert.equal(digest, "c1349250b029fe3fd83e27fb04cd55a80f640a1f02749bebdcf21002dda6d6dd");
  artifacts.push(bytes);
  console.log(`${cwd}: 112 characters, ${bytes.length} bytes, ${digest}`);
}

assert(artifacts[0].equals(artifacts[1]));
console.log("Byte-for-byte comparison: PASS");
NODE
```

## Research and submission preparation

`RESEARCH.md` was created before `main.ts` and `entry.txt`. It quotes the actual
texts of **12 distinct CAPTCHA rival artifacts**, each fetched with curl and
HTTP 200, with entrant handles, submission IDs, and source URLs. It also quotes
eight directly fetched final artifacts from resolved analogous competitions,
with final ranks or winner attribution. The current CAPTCHA board is documented
as blind and empty; none of the sampled rivals is presented as a known leader.

The README contains all three requested live competition, rank, and reward
badges using this competition ID and `captcha-one-liner-20261208`. It records the
About homepage, the four topics, and the `gh repo edit` command for after push.
The local build and gate checks do not establish a comedy score or submission
receipt. Publication, transcript packaging, signing, and competition submission
are subsequent platform steps.
