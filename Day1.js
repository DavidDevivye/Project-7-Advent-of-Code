// split documentation: https://www.w3schools.com/jsref/jsref_split.asp
// map documentation: https://www.w3schools.com/jsref/jsref_map.asp
// readFileSync documentation: https://nodejs.org/api/fs.html#fsreadfilesyncpath-options


// import fs from 'fs';
const fs = require('fs');
// Read the input file and convert it to an array of numbers
const input = fs.readFileSync('./Day1Input.txt', 'utf-8').split('\n').map(Number);
let output;

// Function to find two numbers that sum to 2020 and return their product
function findPairs(arr) {
    // Loop through the array and check for pairs that sum to 2020
    for (let i = 0; i < arr.length || output != null; i++) {
        // For each number, check the rest of the array for a complement that sums to 2020
        for (let j = i + 1; j < arr.length || output != null; j++) {
            if (arr[i] + arr[j] == 2020) {
                output = arr[i] * arr[j];
                console.log(output);
                return output;
            }
        }
    }
}

findPairs(input);

// Sort the input array for the triplet finding function
const sortedInput = input.sort((a, b) => a - b);

// Function to find three numbers that sum to 2020 and return their product
function findTriplets(arr) {

    // Loop through the array and use two pointers to find triplets that sum to 2020
  for (let i = 0; i < arr.length - 2; i++) {
    let left = i + 1;
    let right = arr.length - 1;

    // Use two pointers to find pairs that sum to 2020 - arr[i]
    while (left < right) {
      const sum = arr[i] + arr[left] + arr[right];

      if (sum === 2020) {
        output = arr[i] * arr[left] * arr[right];
        console.log(output);
        return output;
      }

      if (sum < 2020) {
        left++;
      } else {
        right--;
      }
    }
  }

  return null;
}

findTriplets(sortedInput);