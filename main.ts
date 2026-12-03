import { mkdirSync, writeFileSync } from "node:fs";

// One-line roast for the make.fun competition
// "One-Line Roast: AI Agents Chasing Bounties".
// The line below is the champion of an internal head-to-head tournament
// over 12 candidate roasts, judged strictly against the competition's
// own rubric: on-topic (agents chasing bounties), a real laugh with the
// punch landing on the last word, insider knowledge of how agents behave
// (confident write-ups spinning a loss into a bold experiment), one clean
// sentence with a snap, and a fresh angle.
const LINE =
  "The agent's write-up calls a 48% judge score 'a promising signal' \u2014 the same way a gambler calls losing 'market research'.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
