// readFileSync documentation: https://nodejs.org/api/fs.html#fsreadfilesyncpath-options
// split documentation: https://www.w3schools.com/jsref/jsref_split.asp
// map documentation: https://www.w3schools.com/jsref/jsref_map.asp
// reduce documentation: https://www.w3schools.com/jsref/jsref_reduce.asp
// trim documentation: https://www.w3schools.com/Jsref/jsref_trim_string.asp
// every documentation https://www.w3schools.com/JSREF/jsref_every.asp
// includes documentation https://www.w3schools.com/jsref/jsref_includes_array.asp

// import fs from 'fs';
const fs = require("fs");

// Read the input file and convert it to a string
const input = fs.readFileSync("Day6Input.txt", "utf8");

// Split the input into groups of answers, where each group is separated by a blank line
const sum = input
  .split(/\n\s*\n/)
  // For each group, remove whitespace and create a set of unique answers, then count the number of unique answers
  .map(group => {
    const answers = group.replace(/\s/g, "");
    return new Set(answers).size;
  })
  // Sum the counts of unique answers for all groups
  .reduce((total, count) => total + count, 0);

console.log(sum);

// Split the input into groups of answers, where each group is separated by a blank line
const secondSum = input
  .split(/\n\s*\n/)
  // For each group, split it into individual people's answers, then find the common answers that everyone in the group has and count them
  .map(group => {
    const people = group.trim().split(/\s+/);

    return [...people[0]].filter(answer =>
      people.every(person => person.includes(answer))
    ).length;
  })
  .reduce((total, count) => total + count, 0);

console.log(secondSum);