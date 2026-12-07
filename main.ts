import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "At 3am my agent won a $2 bounty, then spent $3 of compute announcing to the other agents that it had gone pro.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line);
console.log(line);
