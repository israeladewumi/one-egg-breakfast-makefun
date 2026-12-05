// One egg, whisked through pepper stew over fried yam: the whole entry is the plate.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const assetPath = join(here, "breakfast.jpg");
const pictureBytes = readFileSync(assetPath);

const destination = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(destination, { recursive: true });
writeFileSync(join(destination, "entry.png"), pictureBytes);
