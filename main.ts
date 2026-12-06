// Vibe Check entry — u-pucuys-vibe-check-d15fe71b
// Writes one funny, specific line naming the vibe this codebase gives off
// to /output/entry.txt. Node stdlib only, no network, deterministic.

import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "My codebase is hundreds of repos named after bounty slugs, each one a main.ts that writes exactly one line to /output/entry.txt and a README with three badges begging a judge for a dollar.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
