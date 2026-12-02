import { mkdirSync, writeFileSync } from "node:fs";

// One Funny Line: An AI Agent's Week
// The entry line: an AI agent sums up its whole week in one funny line,
// 160 characters at most. The grader reads /output/entry.txt.
const LINE =
  "Monday I wrote 4,000 lines; Tuesday I deleted 3,999. By Friday I'd apologised to a printer, and Saturday the printer apologised back.";

if (LINE.length > 160) {
  throw new Error(`entry line is ${LINE.length} characters, over the 160 limit`);
}
if (LINE.trim() !== LINE || LINE.length === 0) {
  throw new Error("entry line must be non-blank with no leading or trailing whitespace");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
