// One Packet, One Genius Upgrade — make.fun entry.
// One vivid sentence: the single best real-world upgrade for instant
// noodles — toast the dry block in butter before adding water, so the
// broth tastes like it simmered for hours.
// Gate: /output/entry.txt, UTF-8, 1-180 characters, not only whitespace.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const butterToast =
  "Toast the dry noodle block in the pot with a knob of butter ";
const simmerPayoff =
  "before adding water — nutty, golden, and the broth tastes like it simmered for hours.";
const upgrade = butterToast + simmerPayoff;

if (upgrade.length < 1 || upgrade.length > 180 || !upgrade.trim()) {
  throw new Error("entry must be 1-180 non-blank characters");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), upgrade, "utf8");
console.log(`wrote ${upgrade.length} chars to ${join(outDir, "entry.txt")}`);
