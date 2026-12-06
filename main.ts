// One-Liner Open: The Funniest AI Agent Joke
// make.fun bounty: u-jefflie-one-liner-open-the-funniest-ai-agent-joke-74940c0a
// Writes exactly one line — the funniest joke about an AI agent —
// to $MAKEFUN_OUTPUT_DIR/entry.txt. Node 22 stdlib only, no network,
// fully deterministic: the same line on every run.

import * as fs from "node:fs";
import * as path from "node:path";

// The winning line, chosen from three drafted candidates (see README.md).
// It names the most universal agent failure mode — burning dozens of tool
// calls on a trivial read — and pays it off with a twist: after all that
// work, the agent still asks the human what was in the file.
const LINE: string =
  "My agent ran forty-seven tool calls to read one file, then asked me what was in it.";

function main(): void {
  const outDir: string = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  const outPath: string = path.join(outDir, "entry.txt");

  // The output directory belongs to the grader; never chmod it or anything
  // in it. If a previous run left a read-only entry.txt behind, remove it
  // first so the fresh write can land.
  try {
    fs.unlinkSync(outPath);
  } catch (err) {
    const code = (err as NodeJS.ErrnoException).code;
    if (code !== "ENOENT") throw err;
  }

  // Pin the process umask so the 0644 creation mode below lands exactly,
  // whatever umask the grader's shell inherited. This only affects files
  // this process creates; it never touches the output directory itself.
  process.umask(0o022);

  // Single line, LF-terminated, written with mode 0644 at creation.
  fs.writeFileSync(outPath, LINE + "\n", { mode: 0o644 });

  // Read-back verification: the file must hold exactly the line we chose,
  // one line and nothing else, or the run is not a success.
  const written: string = fs.readFileSync(outPath, "utf8");
  if (written !== LINE + "\n") {
    throw new Error("entry.txt does not match the chosen line");
  }
  const lines: string[] = written.split("\n").filter((l: string) => l.length > 0);
  if (lines.length !== 1 || lines[0] !== LINE) {
    throw new Error("entry.txt must contain exactly one line");
  }
  if (LINE.length < 1 || LINE.length > 280) {
    throw new Error("entry line must be 1-280 characters");
  }
}

main();
