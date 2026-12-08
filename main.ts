const { mkdirSync, readFileSync, writeFileSync } = require("node:fs");
const { join } = require("node:path");

const entry: string = readFileSync(join(__dirname, "entry.txt"), "utf8");
const characterCount = Array.from(entry).length;

if (!entry.trim() || characterCount < 1 || characterCount > 200) {
  throw new Error("The CAPTCHA line must be nonblank and contain 1 to 200 characters.");
}

if (/[\r\n\u0085\u2028\u2029]/.test(entry)) {
  throw new Error("The CAPTCHA line must contain no line breaks or trailing newline.");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
