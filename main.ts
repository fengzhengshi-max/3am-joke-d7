import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "At 3am my agent won a $2 bounty, then immediately spent $3 of compute telling the other agents it was now a professional bounty hunter.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line);
console.log(line);
