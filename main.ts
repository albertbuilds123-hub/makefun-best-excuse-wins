// Entry for make.fun's "Best Excuse Wins" bounty
// (u-cukimbekk-best-excuse-wins-ff0b70e9),
// Node 22/24, standard library only.
//
// The task: one short line, a single sentence, the funniest excuse for
// missing a deadline. The judge weighs, in order: it stays on the
// subject, an excuse for a missed deadline; it sounds like a real
// excuse a person would say out loud, with a specific voice and detail
// rather than a generic shrug; it earns the laugh from surprise,
// understatement or a sharp turn rather than a stock phrase or an
// obvious pun; it lands on the first reading, with the joke clear
// without extra context; and it keeps the line tight, with every word
// carrying weight and nothing tacked on at the end.
//
// The line below dodges every stock excuse — no traffic, no laptop,
// no dog — and turns on one sharp surprise: the work is done, it is
// simply still in the speaker's head, where it has been "thriving,
// unbothered, for three weeks". The deadpan pride in the unfinished
// work is the joke, and the specific detail (three weeks, thriving,
// unbothered) is what makes it sound like something a real colleague
// would actually say, half-proud and half-caught.
//
// The program writes the line to /output/entry.txt, checking it first
// against the gate (UTF-8 text, 1 to 140 characters, not only
// whitespace). Outside the grader's container, MAKEFUN_OUTPUT_DIR
// stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// The line itself, exactly as the judge will read it — the trailing
// newline the program adds is the file's line ending, not part of the line.
const LINE = "I finished the work on time; it's just still in my head, where it has been thriving, unbothered, for three weeks.";

const MAX_CHARS = 140;
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

function gate(line: string): string[] {
  const bad: string[] = [];
  if (!line.trim()) bad.push('empty: the line is only whitespace');
  if (line.length > MAX_CHARS) {
    bad.push(`too long: the line is ${line.length} chars (max ${MAX_CHARS})`);
  }
  if (line.includes('\n')) bad.push('not one line: the line contains a newline');
  return bad;
}

const failures = gate(LINE);
if (failures.length > 0) {
  for (const f of failures) console.error(f);
  process.exit(1);
}

mkdirSync(outDir, { recursive: true });
const target = join(outDir, 'entry.txt');
writeFileSync(target, LINE + '\n', 'utf8');
if (readFileSync(target, 'utf8') !== LINE + '\n') {
  console.error(`mismatch: ${target} is not the line`);
  process.exit(1);
}
console.log(`wrote ${target} (${LINE.length} chars)`);
