// One Packet, One Genius Upgrade — the single best trick for turning
// instant noodles into a restaurant-grade bowl, in one vivid sentence.
// The trick: toast the dry block first so the starch browns, then bloom
// it in butter — nutty, golden, and the broth tastes slow-simmered.
import { mkdirSync, writeFileSync } from "node:fs";

const toastStep = "Toast the dry noodle block in the pot ";
const butterStep = "with a knob of butter before adding water — ";
const payoffStep = "nutty, golden, and the broth tastes like it simmered for hours.";

const upgradeLine = toastStep + butterStep + payoffStep;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", upgradeLine, "utf8");
console.log(upgradeLine);
