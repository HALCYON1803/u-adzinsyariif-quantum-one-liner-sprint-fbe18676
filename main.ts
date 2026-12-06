// Quantum One-Liner Sprint — entry program.
//
// Writes exactly one original line of quantum comedy to /output/entry.txt.
// The line is spoken by a quantum computer, in its own curious voice: it ran
// thousands of simulations of a first date, and the physics kept betraying it.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry line: a 3-beat mini-story told by a quantum computer that is
// genuinely puzzled by its own results. Beat one sets the scene (4,096
// simulations — a countable hook, and a power of two, as a quantum computer
// would count). Beat two escalates (she leaves in every single one, before
// the appetizers). Beat three twists on superposition: collapsing the
// waveform still leaves our narrator stood up twice.
const LINE =
  "I ran 4,096 simulations of my first date. In every one, she left before the appetizers — so I collapsed the waveform, stayed home, and still got stood up twice.";

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
