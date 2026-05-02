// readFileSync documentation: https://nodejs.org/api/fs.html#fsreadfilesyncpath-options
// replace documentation: https://www.w3schools.com/jsref/jsref_replace.asp
// split documentation: https://www.w3schools.com/jsref/jsref_split.asp
// map documentation: https://www.w3schools.com/jsref/jsref_map.asp
// reduce documentation: https://www.w3schools.com/jsref/jsref_reduce.asp
// sort documentation: https://www.w3schools.com/js/js_array_sort.asp#mark_sort

// import fs from 'fs';
const fs = require("fs");

// Read the input file and convert it to an array of strings
const input = fs.readFileSync("Day5Input.txt", "utf8");

// Function to convert a boarding pass string into a seat ID
function getSeatId(pass) {
    // Replace F and L with 0, and B and R with 1 to create a binary representation of the seat ID
  const binary = pass
    .replace(/[FL]/g, "0")
    .replace(/[BR]/g, "1");

  return parseInt(binary, 2);
}

// Calculate the highest seat ID by mapping each boarding pass to its seat ID and then reducing to find the maximum
const highestSeatId = input
  .split("\n")
  .map(getSeatId)
  .reduce((max, id) => Math.max(max, id), 0);

console.log(highestSeatId);

//  map each boarding pass to its seat ID 
// sort the list of seat IDs 
const seatIds = input
  .split("\n")
  .map(getSeatId)
  .sort((a, b) => a - b);

let mySeat = null;

// Loop through the sorted seat IDs to find the seat that is not in the list but has IDs before and after it
for (let i = 0; i < seatIds.length - 1; i++) {
  if (seatIds[i] + 1 !== seatIds[i + 1]) {
    mySeat = seatIds[i] + 1;
    break;
  }
}

console.log(mySeat);