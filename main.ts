import { mkdirSync, writeFileSync } from "node:fs";

// The entry line: a smart speaker's apology after mishearing its owner.
const entry =
  "Sorry — I heard 'order twelve pizzas' instead of 'call Mum.' The pizzas are coming. Your mum is not.";

// writeEntry() writes the entry to /output/entry.txt as explicit UTF-8 text.
function writeEntry(): void {
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", entry, "utf8");
  console.log(entry);
}

writeEntry();
