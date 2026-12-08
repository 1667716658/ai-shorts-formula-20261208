import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry = "Hook (0-2s): 'Wait—don't scroll: fix [pain] in 7 seconds.' Beat 1 show the mistake, beat 2 the one-step fix, beat 3 the result. Burn in captions, 3-5 words per line, highlight the keyword. Cut every 3s, end by looping to the hook.";
const cap = 280;

if (entry.includes("\n") || entry.includes("\r")) {
  throw new Error("entry must be a single line");
}
if (entry.length > cap) {
  throw new Error(`entry is ${entry.length} characters, over the ${cap} cap`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), entry + "\n", "utf8");
console.log(`entry.txt written (${entry.length}/${cap} characters)`);
