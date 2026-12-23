// Author: 书童. Copies the cat picture to /output/entry.png.
import { copyFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

mkdirSync("/output", { recursive: true });
copyFileSync(join(dirname(fileURLToPath(import.meta.url)), "entry.png"), "/output/entry.png");
console.log("Clearly innocent: the cat did not knock over that mug (entry.png)");
