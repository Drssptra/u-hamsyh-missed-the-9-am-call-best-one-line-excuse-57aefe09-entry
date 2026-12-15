import { writeFileSync } from "node:fs";

// One-line excuse for missing the 9 AM call.
// Revision: the comedy is the politeness trap — one wrong click, then
// too embarrassed to leave, until the strangers' meeting owns you.
// Specific, self-deprecating, and free of alarm/traffic clichés.
const line =
  "Sorry — I joined the wrong 9 AM call, stayed too long to leave politely, and now owe strangers a status update.";

if (line.length < 1 || line.length > 120) {
  throw new Error(`entry must be 1-120 characters, got ${line.length}`);
}

for (const path of ["/output/entry.txt", "./entry.txt"]) {
  try {
    writeFileSync(path, line + "\n", "utf8");
  } catch {
    // /output may not exist locally; the fallback path covers that.
  }
}

console.log(line);
