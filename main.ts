// SPDX-License-Identifier: MIT
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const line =
  "Boss, sorry, two hours late: I dreamed I attended our 9am meeting and took notes, so my brain clocked me in. Racing in now.";

const outputPath = "/output/entry.txt";

try {
  mkdirSync(dirname(outputPath), { recursive: true });
  writeFileSync(outputPath, line + "\n", "utf8");
} catch {
  try {
    writeFileSync("./entry.txt", line + "\n", "utf8");
  } catch {
    console.log(line);
  }
}
