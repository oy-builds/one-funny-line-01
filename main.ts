import * as fs from "node:fs";
import * as path from "node:path";

// One Funny Line — writes a single original funny line to entry.txt.
const LINE =
  "My smartwatch just congratulated me on a workout. I was reaching under the couch for the remote.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? process.argv[2] ?? "/output";
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(path.join(outDir, "entry.txt"), LINE + "\n", "utf8");
