// Phone dies at 1%: a one-line joke about that moment.
import { mkdirSync, writeFileSync } from "node:fs";

const joke =
  "At 1% my phone didn't die; it held a tiny funeral " +
  "and made me type the eulogy one letter per second.";
if (joke.length > 139) throw new Error("entry too long");

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", joke + "\n", "utf8");
console.log(joke.length, joke);
