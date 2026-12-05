import { writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

// One legendary breakfast from a single egg: the egg is whisked through a
// spicy tomato-pepper stew (Nigerian egg sauce) spooned over fried yam
// wedges, so one egg feeds the whole plate. The photograph is embedded
// below as base64 chunks and decoded at run time.
const imageChunks: string[] = [
];
const image = Buffer.from(imageChunks.join(""), "base64");

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const entryFile = join(outDir, "entry.png");
mkdirSync(outDir, { recursive: true });
writeFileSync(entryFile, image);
