// readFileSync documentation: https://nodejs.org/api/fs.html#fsreadfilesyncpath-options
// split documentation: https://www.w3schools.com/jsref/jsref_split.asp
// map documentation: https://www.w3schools.com/jsref/jsref_map.asp
// reduce documentation: https://www.w3schools.com/jsref/jsref_reduce.asp
// includes documentation https://www.w3schools.com/jsref/jsref_includes_array.asp
// match documentation https://www.w3schools.com/jsref/jsref_match.asp
// push documentation https://www.w3schools.com/jsref/jsref_push.asp
// add documentation https://www.w3schools.com/jsref/jsref_set_add.asp
// pop documentation https://www.w3schools.com/jsref/jsref_pop.asp


// import fs from 'fs';
const fs = require("fs");

// Read the input file and convert it to a string
const input = fs.readFileSync("Day7Input.txt", "utf8");

// Split the input into lines and create a graph representation of the bag rules
const rules = input.split(/\r?\n/);

// contains will be a forward graph where each key is a bag color and the value is an array of objects representing the bags it contains (with count and color)
// canContain will be a reverse graph where each key is a bag color and the value is an array of bag colors that can contain it
const contains = {};  
const canContain = {}; 

// Parse each rule to populate the contains and canContain graphs
for (const rule of rules) {

    // Each rule is in the format: "light red bags contain 1 bright white bag, 2 muted yellow bags."
  const [outer, inner] = rule.split(" bags contain ");

    // If the rule states that the bag contains no other bags, we can skip it
  if (inner.includes("no other bags")) {
    contains[outer] = [];
    continue;
  }
  // Split the inner part of the rule to get the individual contained bags
  const innerBags = inner.split(", ");

  // Initialize the contains graph for the outer bag color
  contains[outer] = [];

  // For each contained bag, extract the count and color, and update both the contains and canContain graphs
  for (const bag of innerBags) {
    const match = bag.match(/(\d+) (.+?) bags?/);
    if (!match) continue;

    const count = Number(match[1]);
    const color = match[2];

    // forward graph (for part 2)
    contains[outer].push({ count, color });

    // reverse graph (for part 1)
    if (!canContain[color]) canContain[color] = [];
    canContain[color].push(outer);
  }
}

// Function to count how many bag colors can eventually contain the target bag color using a depth-first search on the reverse graph
function countCanContain(target) {
  const seen = new Set();
  const stack = [target];

  // While there are still colors to explore in the stack, pop one and add its outer bags to the stack if they haven't been seen before
  while (stack.length) {
    const color = stack.pop();

    // For each bag color that can contain the current color, if it hasn't been seen before, add it to the seen set and push it onto the stack for further exploration
    for (const outer of canContain[color] || []) {
      if (!seen.has(outer)) {
        seen.add(outer);
        stack.push(outer);
      }
    }
  }

  return seen.size;
}

// Function to count how many individual bags are required inside a single target bag color using a recursive depth-first search on the forward graph
function countInside(color) {
  return (contains[color] || []).reduce((total, bag) => {
    return total + bag.count + bag.count * countInside(bag.color);
  }, 0);
}

console.log("Part 1:", countCanContain("shiny gold"));
console.log("Part 2:", countInside("shiny gold"));