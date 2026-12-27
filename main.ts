import { readFileSync, writeFileSync, readdirSync } from "node:fs";

const fileName = readdirSync("/input")[0];
const text = readFileSync("/input/" + fileName, "utf8");
const swappedText = text.replace(/([^\n])([^\n])/gu, "$2$1");
writeFileSync("/output/" + fileName.replace(/\.in$/, ".out"), swappedText);
