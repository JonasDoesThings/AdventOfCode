import {readFileSync} from "node:fs";

const inputText = readFileSync("in.txt", "utf8").trim();

const map = ["r", "o", "y", "g", "b", "v"];
let currentPos = 0;
let acc = 0;

for (const instruction of inputText.split("")) {
    const matchPos = map.indexOf(instruction);
    if(matchPos < currentPos) {
        console.log(acc, "+=", (map.length - (currentPos - matchPos)));
        acc += (map.length - (currentPos - matchPos));
        console.log("acc->", acc);
    } else if(matchPos === currentPos) {
        console.log(acc, "+=", (map.length));
        acc += map.length;
        console.log("acc->", acc);
    } else {
        console.log(acc, "+=", (matchPos-currentPos));
        acc += (matchPos - currentPos);
        console.log("acc->", acc);
    }
    currentPos = matchPos;
}

console.log("part1=", acc);