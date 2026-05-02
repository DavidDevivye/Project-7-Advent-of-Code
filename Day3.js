// readFileSync documentation: https://nodejs.org/api/fs.html#fsreadfilesyncpath-options
// split documentation: https://www.w3schools.com/jsref/jsref_split.asp

//import fs from 'fs';
const fs = require("fs");

// Read the input file and convert it to an array of strings
const input = fs.readFileSync("Day3Input.txt", "utf8").split("\n");


// Function to count the number of trees encountered for a given slope
function countTrees(arr, right, down) {
    // k is the horizontal position, treeCount counts the number of trees, and rowLength is the length of each row in the map
    let k = 0;
    let treeCount = 0;
    let rowLength = arr[0].length - 1;

    // Loop through the map, moving down by the specified amount and right by the specified amount, counting trees as we go
    for(let i = down; i < arr.length; i += down) {
        k = k + right;
        if (arr[i][k % rowLength] === "#") {
            treeCount++;
        }
    }
    return treeCount;
}

// Count the number of trees encountered for each of the specified slopes and store the results in an array
let slopes = [
countTrees(input, 1, 1),
countTrees(input, 3, 1),
countTrees(input, 5, 1),
countTrees(input, 7, 1),
countTrees(input, 1, 2),
];


// Calculate the product of the number of trees encountered for each slope
let product = 1;
for (let i = 0; i < slopes.length; i++) {
    product *= slopes[i];
}

console.log("First slope tree count: " + slopes[0]);
console.log("Product of all slopes: " + product);
