import { mkdirSync, writeFileSync } from "node:fs";

// One bold line: by end-2027 every exchange runs an AI tax agent.
// The twist is the speed — the agent files before you finish reading the audit.
const opener = "By December 2027 every crypto exchange ";
const middle = "runs an AI agent that files your taxes ";
const closer = "before you finish reading the audit.";

const line = opener + middle + closer;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
console.log(line);
