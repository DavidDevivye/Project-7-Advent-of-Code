// readFileSync documentation: https://nodejs.org/api/fs.html#fsreadfilesyncpath-options
// split documentation: https://www.w3schools.com/jsref/jsref_split.asp
// every documentation https://www.w3schools.com/JSREF/jsref_every.asp
// includes documentation https://www.w3schools.com/jsref/jsref_includes_array.asp
// map documentation: https://www.w3schools.com/jsref/jsref_map.asp
// fromEntries documentation https://www.w3schools.com/jsref/jsref_object_fromentries.asp
// test documentation https://www.w3schools.com/jsref/jsref_regexp_test.asp
// filter documentation https://www.w3schools.com/jsref/jsref_filter.asp



// import fs from 'fs';
const fs = require("fs");

// Read the input file and convert it to an array of strings
const input = fs.readFileSync("Day4Input.txt", "utf8");

// List of required fields for passport validation
const requiredFields = ["byr", "iyr", "eyr", "hgt", "hcl", "ecl", "pid"];

// Split the input into individual passports using a regular expression that matches blank lines
const passports = input.split(/\n\s*\n/);

// Check for required fields
function hasRequiredFields(passport) {
  return requiredFields.every(field => passport.includes(field + ":"));
}

// Validation for each field according to the specified rules
function isValidValues(passport) {
    // Convert the passport string into an object of key-value pairs for easier validation
  const fields = Object.fromEntries(
    passport.split(/\s+/).map(pair => pair.split(":"))
  );

  return (
    // Validate birth year, issue year, expiration year, height, hair color, eye color, and passport ID using regular expressions and range checks
    /^\d{4}$/.test(fields.byr) && +fields.byr >= 1920 && +fields.byr <= 2002 &&
    /^\d{4}$/.test(fields.iyr) && +fields.iyr >= 2010 && +fields.iyr <= 2020 &&
    /^\d{4}$/.test(fields.eyr) && +fields.eyr >= 2020 && +fields.eyr <= 2030 &&
    (
        // Validate height in either cm or in, with appropriate ranges for each unit
        /^1([5-8]\d|9[0-3])cm$/.test(fields.hgt) ||
        /^(59|6\d|7[0-6])in$/.test(fields.hgt)
    ) &&
    // Validate hair color as a # followed by exactly six hexadecimal characters, eye color as one of the specified values, and passport ID as a nine-digit number
    /^#[0-9a-f]{6}$/.test(fields.hcl) &&
    /^(amb|blu|brn|gry|grn|hzl|oth)$/.test(fields.ecl) &&
    /^\d{9}$/.test(fields.pid)
  );
}

// Combine both previous functions
function isValidPassport(passport) {
  return hasRequiredFields(passport) && isValidValues(passport);
}


const validCount = passports.filter(hasRequiredFields).length;
const strictValidCount = passports.filter(isValidPassport).length;

console.log(validCount);
console.log(strictValidCount);