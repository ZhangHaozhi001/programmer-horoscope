// Funniest One-Line Programmer Horoscope — make.fun entry.
//
// The entry is a single one-line horoscope for a programmer, written to
// /output/entry.txt exactly as-is: 123 characters, UTF-8, no trailing
// newline. The line opens like a real star-sign forecast ("Mercury enters
// retrograde in your house of deployments") and only turns into a joke in
// its last few words — a Friday release going live at 4:58 p.m. and paging
// its author at 4:59 — which is the stinging, very real developer truth
// the judge brief rewards: horoscope voice, second person, a forecast
// about the days ahead, and real deploy / on-call life, with none of the
// stock programmer material (no coffee, no 404, no "works on my machine").

import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "Mercury enters retrograde in your house of deployments, so Friday's release will go live at 4:58 p.m. and page you at 4:59.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
