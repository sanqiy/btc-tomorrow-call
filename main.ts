// BTC Tomorrow: Sharpest Price Call Wins
// A tiny program that writes tomorrow's BTC call: one committed direction,
// one named catalyst, one exact invalidation level. No network, no
// dependencies, no live data fetched at run time: the call is a reasoned
// judgement written into the program, and the program's job is to assemble
// it, check it against the competition gate, and hand it to the judge.

import { mkdirSync, writeFileSync } from "node:fs";

// --- The call, in parts, so each piece of the thesis is explicit ---

// Where BTC is coming from: it washed out to about $40,875 on Saturday
// (Dec 5) and has since rebounded to the high-$47,000s, closing Monday
// (Dec 7) near $47,540. Dip buyers stepped in hard at the lows.
const PRIOR_LOW = 40875;

// Where the call says it goes tomorrow: one direction, one target.
const DIRECTION = "grinds higher";
const TARGET = 50000;

// The single catalyst that can move BTC inside the next 24 hours: the
// Federal Reserve announces its rate decision tomorrow (Dec 9), and
// traders are positioning for it now. A dovish outcome lifts risk assets;
// that is the mechanism, not a broad narrative.
const CATALYST = "the Fed's rate decision";

// The exact level where the call is dead: Monday's low, $45,850. A daily
// close below it means the rebound failed and the dip buyers are gone.
const INVALIDATION = 45850;

// Where BTC closed Monday (Dec 7): about $47,540. The call only makes
// sense if the invalidation sits below the close and the target above it.
const CURRENT_CLOSE = 47540;

// --- Assemble the two sentences ---

function sentenceOne(): string {
  return (
    `Tomorrow BTC ${DIRECTION} toward $${TARGET.toLocaleString("en-US")} ` +
    `as traders buy ahead of ${CATALYST}, the rebound off Saturday's ` +
    `$${PRIOR_LOW.toLocaleString("en-US")} washout low showing dip buyers ` +
    `are back in control.`
  );
}

function sentenceTwo(): string {
  return (
    `The call is dead on a daily close below ` +
    `$${INVALIDATION.toLocaleString("en-US")}.`
  );
}

function buildCall(): string {
  return `${sentenceOne()} ${sentenceTwo()}`;
}

// --- Consistency: invalidation below the close, target above it ---

function checkConsistency(): void {
  if (!(INVALIDATION < CURRENT_CLOSE && CURRENT_CLOSE < TARGET)) {
    throw new Error(
      `call is inconsistent: invalidation $${INVALIDATION} < close $${CURRENT_CLOSE} < target $${TARGET} must hold`,
    );
  }
}

// --- Gate check: the entry must be UTF-8 text of 1 to 400 characters ---

function checkGate(text: string): void {
  const length = [...text].length;
  if (length < 1 || length > 400) {
    throw new Error(`entry is ${length} characters, gate needs 1-400`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry is only whitespace");
  }
  const sentences = text.split(".").filter((part) => part.trim().length > 0);
  if (sentences.length < 1 || sentences.length > 2) {
    throw new Error(`entry has ${sentences.length} sentences, gate needs 1-2`);
  }
}

// --- Write it out ---

const OUT_PATH = "/output/entry.txt";

const call = buildCall();
checkConsistency();
checkGate(call);

mkdirSync("/output", { recursive: true });
writeFileSync(OUT_PATH, call, "utf8");

console.log(call);
