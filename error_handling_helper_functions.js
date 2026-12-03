// TODO: Create a function that validates user input
function validateInput(input) {
  if (!input || typeof input !== "string" || input.trim() === "") {
    throw new Error("Input cannot be empty");
  }
  return "Input is valid";
}

try {// Example usage (wrapped in try...catch so it doesn't crash the script)

  console.log(validateInput(""));
} catch (error) {
  console.error("Validation Error:", error.message);
}
// Example usage (wrapped in try...catch so it doesn't crash the script)

// TODO: Create a function that demonstrates multiple error types
function demonstrateMultipleErrorTypes(value) {
  try {
    if (typeof value !== "number") {
      throw new TypeError("Expected a number, but received " + typeof value);
    }
    if (value < 0) {
      throw new RangeError("Number cannot be negative");
    }
    if (value === 0) {
      throw new Error("Value cannot be zero");
    }
    return 100 / value;
  } catch (error) {
    console.error(`${error.name}: ${error.message}`);
  }
}

// TODO: Create a collection of helper functions for string manipulation
const stringHelpers = {
  toUpperCase: (str) => str.toUpperCase(),
  toLowerCase: (str) => str.toLowerCase(),
  capitalize: (str) => str.charAt(0).toUpperCase() + str.slice(1),
  reverse: (str) => str.split("").reverse().join("")
};

// TODO: Create helper functions for array operations
const arrayHelpers = {
  getFirst: (arr) => arr[0],
  getLast: (arr) => arr[arr.length - 1],
  sum: (arr) => arr.reduce((total, num) => total + num, 0),
  removeDuplicates: (arr) => [...new Set(arr)]
};
