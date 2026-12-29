import { readdirSync, readFileSync, writeFileSync } from "fs";
const n = readdirSync("/input")[0];
writeFileSync("/output/" + n.slice(0, -2) + "out", readFileSync("/input/" + n).map((b) => b ^ ((b - 65 & 223) < 26) * 32));
