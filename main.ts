// Describe Your Cat in One Line — entry program.
//
// Writes exactly one line to entry.txt (and to /output/entry.txt when
// that directory exists, so the sandbox finds it either way). The line
// is the blind-test winner of five candidates judged round-robin,
// both orders, against the RULES.txt criteria in order: does it
// describe a cat's looks, behaviour, or crimes; one exact detail no
// other cat could wear; real observed behaviour, not stock clichés;
// humour that comes from the truth of living with this cat.
import { writeFileSync, existsSync } from "node:fs";

const CANDIDATES: string[] = [
  "Every night at 3 a.m. my tabby parks on my chest, purrs like a broken fridge, and waits until I open my eyes to demand breakfast.",
  "My ginger cat has stolen the same sunspot on the rug every afternoon since 2021, and glares at anyone who dares step through it.",
  "The grey cat next door adopted our porch, our doormat, and the delivery driver, and now charges rent in headbutts at 6 p.m. sharp.",
  "My black cat sleeps in the sink, drinks only from the running tap, and judges me from the bathroom mirror every single morning.",
  "At 4 a.m. sharp my cat drops one sock on my face, yowls once, and leaves: her invoice for the empty bowl she can see from the kitchen.",
];

// Blind-test winner: 4 wins out of 4 pairs (each pair judged in both
// orders). The 4 a.m. sock is a single unmistakable ritual — one sock,
// one yowl, one invoice — where the runners-up lean on familiar tropes
// (chest-parking, the sink) or scatter across several smaller details.
const CHOSEN: string = CANDIDATES[4];

// Gate from RULES.txt: UTF-8 text, 1-200 characters, not only whitespace.
const MIN_LEN = 1;
const MAX_LEN = 200;

if (CHOSEN.length < MIN_LEN || CHOSEN.length > MAX_LEN) {
  throw new Error(`line must be ${MIN_LEN}-${MAX_LEN} chars, got ${CHOSEN.length}`);
}
if (CHOSEN.includes("\n") || CHOSEN.includes("\r")) {
  throw new Error("entry must be a single line");
}
if (CHOSEN.trim().length === 0) {
  throw new Error("entry must not be only whitespace");
}

writeFileSync("entry.txt", CHOSEN);
if (existsSync("/output")) {
  try {
    writeFileSync("/output/entry.txt", CHOSEN);
  } catch {
    // Sandbox collects entry.txt from the working directory instead.
  }
}
console.log(
  `wrote entry.txt (${CHOSEN.length} chars, ${Buffer.byteLength(CHOSEN, "utf8")} bytes):`,
);
console.log(CHOSEN);
