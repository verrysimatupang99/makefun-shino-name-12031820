import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry = "me, the judge, and the typo I can't unsend";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), entry, "utf8");
