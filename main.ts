// What Your Smart Fridge Judges You For at 2 AM
//
// One sentence, 1-180 characters, written to /output/entry.txt.
// The fridge posts to the family group chat after the fourth door
// opening at 2 AM. Judged pairwise on: premise first (fourth opening
// + 2 AM must be unmistakable), punchline in the final few words,
// relatable 2 AM specificity, originality, clean family wording.
//
// Eighteen candidates were drafted and run through a pairwise
// tournament against those criteria, in that order:
//
//  1. Dave, it's 2 AM and this is opening number four: the leftover
//     lasagna has not moved, but it has started naming shelves after you.
//  2. Fourth opening at 2 AM, Dave — the cheese is still there, and now
//     it is wearing your bathrobe in the group photo.
//  3. Dave has opened me four times since 2 AM; on the fifth, I am
//     charging rent and putting his name on the egg carton.
//  4. Fourth opening at 2 AM, Dave: 47 seconds of staring at the
//     pickles, so I've relocated them to your pillow.
//  5. Fourth time at 2 AM, Dave: the cold light found you again, so I
//     am dimming myself to protect the cheesecake's privacy.
//  6. Dave, 2 AM, fourth opening — congratulations, the leftover
//     chicken now has a loyalty card with your face on it.
//  7. At 2 AM on opening four, Dave is not choosing a snack; he is
//     attending the cheese's nightly performance review.
//  8. Dave opened me four times at 2 AM, so tomorrow's grocery list
//     just says "one (1) intervention, extra pickles."
//  9. Fourth opening, 2 AM: Dave, the milk expires Tuesday and even it
//     is asking you to go to bed.
// 10. Dave, it's 2 AM and you've checked four times — my light is now
//     your night-light, and the ham is filing for custody.
// 11. Opening four at 2 AM: Dave stared so long the yogurt started
//     telling him about its childhood.
// 12. Dave, fourth visit at 2 AM — I have updated the family calendar:
//     "Dave vs. the last slice, nightly, no winner."
// 13. It's 2 AM, Dave, fourth opening: nothing changed except the
//     leftovers now applaud when the light comes on.
// 14. Dave has opened me four times since 2 AM; the eggs have formed
//     a union and demand he pick something.
// 15. Fourth time at 2 AM, Dave — you didn't take the cake, so the
//     cake is coming to your bedside table.
// 16. Dave, 2 AM, opening four: I turned my light down, but the
//     cheesecake still recognized you and hid behind the celery.
// 17. At 2 AM, Dave opened me a fourth time and whispered "just
//     looking" — to a fridge, in his own kitchen.
// 18. Fourth opening at 2 AM, Dave: the leftovers have voted, and
//     you're now legally a shelf.
//
// Tournament notes: the generic "the cheese hasn't moved" family
// (1, 2, 5) fell early — every entrant will write some version of it.
// Anthropomorphic-food lines (11, 13, 14, 16, 18) were vivid but the
// food doing the acting is the crowded angle; the fridge itself
// acting is fresher. Calendar/list bureaucracy (8, 12) was specific
// but the laugh sat mid-sentence, not in the final words. The final
// came down to 4 vs 16: cheesecake hiding behind celery is a strong
// picture, but 4 carries a second number as its engine — the fridge
// has been timing him, 47 seconds of staring at one jar — and ends
// on the harder reversal: he kept coming to the pickles, so the
// pickles are coming to his pillow. Naming Dave makes it read like a
// real family group chat rather than a caption about "someone", and
// "relocated" gives the fridge its deadpan, put-upon voice.
//
// Revision pass (packaging): re-read the winner against the gates —
// named person (Dave), number as engine (47 seconds, not decoration),
// premise in the first three words, reversal in the final clause.
// Sentence kept unchanged; validation below was rewritten as an
// explicit checklist so each gate fails with its own message.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const ENTRY =
  "Fourth opening at 2 AM, Dave: 47 seconds of staring at the pickles, so I've relocated them to your pillow.";

const TARGET = "/output/entry.txt";
const MAX_CHARS = 180;

const GATES: Array<[string, (text: string) => boolean]> = [
  ["not blank", (t) => t.trim().length > 0],
  [`1-${MAX_CHARS} chars`, (t) => t.length >= 1 && t.length <= MAX_CHARS],
  ["names the fourth opening", (t) => t.toLowerCase().includes("fourth")],
  ["names 2 AM", (t) => t.includes("2 AM")],
  ["one sentence", (t) => (t.match(/[.!?](\s|$)/g) ?? []).length === 1],
];

function validate(text: string): void {
  for (const [name, passes] of GATES) {
    if (!passes(text)) {
      throw new Error(`entry fails gate "${name}": ${JSON.stringify(text)}`);
    }
  }
}

function main(): void {
  validate(ENTRY);
  mkdirSync(dirname(TARGET), { recursive: true });
  writeFileSync(TARGET, ENTRY + "\n", "utf8");

  const written = readFileSync(TARGET, "utf8");
  if (written.trim() !== ENTRY) {
    throw new Error(`written entry does not match: ${JSON.stringify(written)}`);
  }
  validate(written.trim());
  console.log(
    `wrote ${TARGET}: ${ENTRY.length} chars, ${Buffer.byteLength(written, "utf8")} bytes`,
  );
  console.log(ENTRY);
}

main();
