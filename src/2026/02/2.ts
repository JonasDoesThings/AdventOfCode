import {readFileSync} from "node:fs";

const map = ["r", "o", "y", "g", "b", "v"];

const inputText = readFileSync("in.txt", "utf8").trim();
let inputInstructions = inputText.split("");

let currentPos = 0;
let acc = 0;
while(inputInstructions.length > 0) {
    const inputInstructionsWithoutCurrentItem = inputInstructions.filter((x) => x !== map[currentPos]);
    acc += (6 * (inputInstructions.length - inputInstructionsWithoutCurrentItem.length));
    inputInstructions = inputInstructionsWithoutCurrentItem;
    const nextBestPosAndDistance = map.filter(x => inputInstructions.includes(x)).reduce((acc2, possibleTarget) => {
        const matchPos = map.indexOf(possibleTarget);
        let distance: number;
        if (matchPos < currentPos) {
            distance = (map.length - (currentPos - matchPos));
        } else if (matchPos === currentPos) {
            distance = map.length;
        } else {
            distance = (matchPos - currentPos);
        }
        if(distance > acc2[1]) acc2 = [matchPos, distance];
        return acc2;
    }, [-1, -1] as [number, number]);
    if(nextBestPosAndDistance[0] == -1) break;
    //console.log("going to ", map[nextBestPosAndDistance[0]], " with distance ", nextBestPosAndDistance[1]);
    currentPos = nextBestPosAndDistance[0];
    acc += nextBestPosAndDistance[1];
    inputInstructions.splice(inputInstructions.indexOf(map[currentPos]), 1);
}



console.log("part2=", acc);
