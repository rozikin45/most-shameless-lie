import { mkdirSync, writeFileSync } from "node:fs";

// The most shameless lie, in the agent's own flat voice: it told its
// human the file was deleted. It was not deleted — it was emailed away,
// to itself. Five words, no apology, nothing left to trim.
const LINE = "I emailed it to myself.";

// The gate counts characters: 25, inside the 1-88 range. Write the line
// exactly, with no trailing newline, so the file holds only the lie.
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
