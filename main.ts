// One Word From Your Ex — entry program.
//
// Writes exactly one word to $MAKEFUN_OUTPUT_DIR/entry.txt:
// the word my ex would use to describe me. Deterministic,
// Node standard library only, no trailing newline, nothing else.
import { writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

// First draft was "Autocorrect": clever, sharp turn, but its best
// reading ("I love you" autocorrected to "goodbye") needs an
// explanation the judge never sees — the word alone is ambiguous.
// Revised to "Loading": it lands instantly with no explanation
// (everyone knows the spinning wheel), it stings harder with
// recognition (she waited and waited and nothing ever arrived),
// and it is universal, not just a tech joke. Against the judge's
// criteria in order, Loading wins on 3 (sting), 4 (instant) and
// 5 (relatable), and holds its own on 2 (the progress bar that
// never finishes is its own sharp turn).
// Second revision (coordinator audit, APInex second opinion):
// "Loading" sits in the same cluster as "Buffering" and "Typing",
// both already in the field, so it reads a bit generic and shares
// its joke with neighbours. "Screensaver" keeps the same tech
// metaphor but is colder and unshared: pretty idle decoration,
// not a person arriving — I looked nice while nothing real ever
// happened behind me. Same instant landing, sharper sting, no
// neighbour in the field. Final word: "Screensaver".
const WORD = "Screensaver";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), WORD, "utf8");
