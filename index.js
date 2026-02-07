import { buildMarkovChain, generate } from "./utils.js";
import fs from "fs";

const text = fs.readFileSync("source.txt", "utf8")
    .split(" ")
    .map(word => word.toLowerCase().trim());
const chain = buildMarkovChain(text);

console.log(generate(chain, "i"));
