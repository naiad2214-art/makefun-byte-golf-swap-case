import { readdirSync, readFileSync, writeFileSync } from "fs";
const input = process.env.MAKEFUN_INPUT_DIR || "/input";
const output = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const name = readdirSync(input).find((file) => file.endsWith(".in"));
const data = readFileSync(input + "/" + name);
writeFileSync(output + "/" + name.replace(".in", ".out"), data.map((byte) => byte ^ ((byte - 65 & 223) < 26) * 32));
