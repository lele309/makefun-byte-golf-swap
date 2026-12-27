import { readdirSync, readFileSync, writeFileSync } from "node:fs";

for (const name of readdirSync("/input")) {
  const text = readFileSync("/input/" + name, "utf8");
  const answer = text.split("\n").map(line => line.replace(/([^\n])([^\n])/gu, "$2$1")).join("\n");
  writeFileSync("/output/" + name.replace(".in", ".out"), answer);
}
