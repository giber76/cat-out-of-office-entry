// Cat's Out-of-Office — one funny line: the auto-reply a cat sets
// up while its owner is on vacation.
//
// Judged against the published brief: on-subject first (it opens
// as the cat's auto-reply and puts the human on vacation), then
// funny, then unmistakably feline, landing in one line, fresh.
//
// Alternatives considered and cut:
//   - taking the human's chair and "legal ownership of the house"
//     (self-important, but chair/management cats are crowded);
//   - "put it in a cardboard box, the only inbox I check" (clean,
//     but the box joke is the first one everyone reaches for).
// The keeper is a specific observed cat habit: batting small
// objects under the fridge, where bottle caps accumulate and are
// never retrieved. Making the sender's deadline one of those
// objects turns an abstract office worry into a physical thing
// the cat has already dealt with. First draft ended on the stock
// tag "and I regret nothing"; the revision adds the bottle caps
// and ends on their fate — "it's never coming back" — so the
// last beat is the consequence, not an attitude.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "Auto-reply from the cat: my human's on vacation, so I've batted your deadline under the fridge with the bottle caps — and like them, it's never coming back.";

function assertEntryValid(line: string): void {
  if (line.length === 0) throw new Error("entry is empty");
  if (line.length > 200) {
    throw new Error(`entry is ${line.length} characters, over the 200 limit`);
  }
  if (!/\S/.test(line)) throw new Error("entry is whitespace-only");
}

assertEntryValid(ENTRY);

const dest = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(dest, { recursive: true });
// No trailing newline: the line itself is the entry, byte for byte.
writeFileSync(`${dest}/entry.txt`, ENTRY, "utf8");
console.log(`wrote ${dest}/entry.txt (${ENTRY.length} characters)`);
