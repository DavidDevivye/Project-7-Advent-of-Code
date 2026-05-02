// split documentation: https://www.w3schools.com/jsref/jsref_split.asp
// map documentation: https://www.w3schools.com/jsref/jsref_map.asp
// trim documentation: https://www.w3schools.com/Jsref/jsref_trim_string.asp
// readFileSync documentation: https://nodejs.org/api/fs.html#fsreadfilesyncpath-options

//import fs from 'fs';
const fs = require("fs");

// Read the input file and convert it to an array of strings
const input = fs.readFileSync("Day2Input.txt", "utf8").trim().split("\n");

let validCount = 0;


// Each line in the input has the format: "1-3 a: abcde"
for (const line of input) {
    // Split the line into its components: policy, letter, and password
  const [policy, letterPart, password] = line.split(" ");

    // The policy is in the format "min-max", so we split it to get the min and max values
  const [min, max] = policy.split("-").map(Number);

  // The letter part is in the format "a:", so we take the first character to get the letter
  const letter = letterPart[0];

  let count = 0;
    // Count how many times the letter appears in the password
  for (const char of password) {
    if (char === letter){
        count++;
    }
  }
  // Check if the count of the letter is within the specified range (min and max)
  if (count >= min && count <= max) {
    validCount++;
  }
}

console.log(validCount);


validCount = 0;


for (const line of input) {
    // Split the line into its components: policy, letter, and password
  const [policy, letterPart, password] = line.split(" ");
    // The policy is in the format "pos1-pos2", so we split it to get the two positions
  const [pos1, pos2] = policy.split("-").map(Number);
    // The letter part is in the format "a:", so we take the first character to get the letter
  const letter = letterPart[0];

  // Convert to 0-based index
  // Return true if correct letter is found at specified position
  const first = password[pos1 - 1] === letter;
  const second = password[pos2 - 1] === letter;


  // Check that exactly one is true
  if (first !== second) {
    validCount++;
  }
}

console.log(validCount);