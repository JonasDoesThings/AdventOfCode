import {readFileSync} from "node:fs";

const inputFile = readFileSync("in.txt", "utf-8");

const distribution = new Map<string, number>();
inputFile.trim().split("\n").forEach((n) => {
    distribution.set(n, (distribution.get(n) ?? 0) + 1);
});
const sorted = [...distribution.entries()].sort((a, b) => (b[1] - a[1]));

console.log("part1: ", sorted.slice(0, 3).reduce((acc, x) => acc * Number(x[0]), 1));
console.log("part2: ", sorted.slice(-3).reduce((acc, x) => acc * Number(x[0]), 1));
