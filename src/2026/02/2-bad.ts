import {readFileSync} from "node:fs";

const inputText = readFileSync("in.txt", "utf8").trim();
const inputInstructions = inputText.split("");

const map = ["r", "o", "y", "g", "b", "v"];
let currentPos = 0;
let acc = 0;

let bestTarget: [string, number] = [map[currentPos], map.length];
while(inputInstructions.length > 0) {
    for(const possibleTarget of map.filter((x) => inputInstructions.includes(x))) {
        const matchPos = map.indexOf(possibleTarget);
        let distance = 0;
        if (matchPos < currentPos) {
            distance = (map.length - (currentPos - matchPos));
        } else if (matchPos === currentPos) {
            distance = map.length;
        } else {
            distance = (matchPos - currentPos);
        }
        if(distance > bestTarget[1]) {
            bestTarget = [possibleTarget, distance];
        }
    }
    //console.log("best target from ", currentPos, " is ", bestTarget[0], " at distance ", bestTarget[1]);

    currentPos = map.indexOf(bestTarget[0]);
    inputInstructions.splice(inputInstructions.indexOf(bestTarget[0]), 1);
    acc += bestTarget[1];
    bestTarget = ["", 0];
}

console.log("part2=", acc);