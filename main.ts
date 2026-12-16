import { mkdirSync, writeFileSync } from "node:fs";

// One tiny invented holiday for today: a name plus a way to celebrate it.
// The celebration is deliberately doable anywhere the sun reaches, and
// the closing pun ("keep the minutes") ties the appointment to the minute
// spent doing nothing.
const entry =
  "Sunbeam Appointment Day: spend one minute in today's warmest patch of light, doing nothing; let the sun keep the minutes.";

// Gate self-check: UTF-8 text of 1 to 140 characters, not only whitespace.
if (entry.trim().length === 0 || [...entry].length > 140) {
  throw new Error(`entry fails the gate: ${[...entry].length} characters`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
