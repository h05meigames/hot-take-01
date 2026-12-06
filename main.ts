import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

// One original line: a controversial but true take on AI coding agents.
// The agents were sold as the end of slow shipping; in practice they moved
// the bottleneck, they did not remove it — the code they pour out in
// minutes still has to be read, understood and verified by a human, and
// that review is now the slowest step of getting software out the door.
const line =
  "AI coding agents did not kill code review; they turned it into the slowest step of shipping software.";

// The bounty requires a 1–199 character line. Count Unicode code points
// (not UTF-16 units or bytes) so multi-byte characters count once, and fail
// loudly instead of writing an out-of-range entry.
//
// v2 fix (real defect in v1): v1 wrote the file first and only validated
// afterwards, so a bad line (out of range, whitespace-only, multi-line)
// would already have landed on disk before the throw — and the grader
// reads the file, not the process exit code. Validation now happens
// BEFORE anything is created or written, so a bad line never reaches
// /output/entry.txt at all.
const codePoints = [...line].length;
if (codePoints < 1 || codePoints > 199) {
  throw new Error(`line must be 1–199 code points, got ${codePoints}`);
}
if (line.trim().length === 0) {
  throw new Error("line must not be whitespace-only");
}
if (line.includes("\n") || line.includes("\r")) {
  throw new Error("line must be exactly one line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, line, "utf8");

// Verify what actually landed on disk, not just the string in memory:
// the grader reads the file, so read it back and assert it is byte-for-byte
// the validated line — one line, no trailing newline.
const written = readFileSync(`${outDir}/entry.txt`, "utf8");
if (written !== line) {
  throw new Error("entry.txt differs from the validated line");
}
if (written.includes("\n")) {
  throw new Error("entry.txt must be exactly one line");
}
