const fs = require("node:fs");

const fileName = fs.readdirSync("/input")[0];
let text = fs.readFileSync("/input/" + fileName, "utf8");
text = text.replace(/([^\n])([^\n])/gu, "$2$1");
fs.writeFileSync("/output/" + fileName.replace(/\.in$/, ".out"), text);
