import { mkdirSync, writeFileSync } from "node:fs";

// One egg, seriously upgraded — until the toddler audits the yolk.
const line =
  "I gave one egg the full hotel treatment — brown butter, chives, flaky salt, toast soldiers — then my toddler stole the yolk and left me the upgraded whites.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n");
console.log(line);
