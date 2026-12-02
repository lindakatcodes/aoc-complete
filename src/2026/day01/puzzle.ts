
import * as h from "../../utils/helpers.js";
const initData = (await h.readData("./src/2026/day01/input.txt")) as string;

// known variables
const parsedInput = h.splitNewLines(initData).map((val) => Number(val));

// functions
const sortValues = (map) => {
  const vals = [...map.entries()];
  return vals.toSorted((a, b) => b[1] - a[1]);
}

const multiMaxThree = (arr) => {
  const topThree = arr.slice(0, 3);
  const keys = topThree.map((entry) => entry[0]);
  return keys[0] * keys[1] * keys[2];
}

const multiMinThree = (arr) => {
  const botThree = arr.slice(-3);
  const keys = botThree.map((entry) => entry[0]);
  return keys[0] * keys[1] * keys[2];
}

// part 1 logic
const itemCounts = h.countArrayItems(parsedInput);
const sorted = sortValues(itemCounts);
const topMultiplied = multiMaxThree(sorted);
console.log(`part 1: ${topMultiplied}`)

// part 2 logic
const botMultiplied = multiMinThree(sorted);
console.log(`part 2: ${botMultiplied}`)

// tests
if (import.meta.vitest) {
  const { describe, it, expect } = import.meta.vitest;

  describe('part 1 test cases', () => {
    const sampleInput = [57, 57, 55, 57, 76, 78, 57, 45, 43, 78, 43, 76, 43, 78, 57, 45, 57, 76, 43, 43, 76];
    const sampleAnswer = 186276;

    it("solves part 1", () => {
      const itemCounts = h.countArrayItems(sampleInput);
      const sorted = sortValues(itemCounts);
      const actualMultiplied = multiMaxThree(sorted);
      expect(actualMultiplied).toEqual(sampleAnswer);
    });
  });

  describe('part 2 test cases', () => {
    const sampleInput = [57, 57, 55, 57, 76, 78, 57, 45, 43, 78, 43, 76, 43, 78, 57, 45, 57, 76, 43, 43, 76];
    const sampleAnswer = 193050;

    it("solves part 2", () => {
      const itemCounts = h.countArrayItems(sampleInput);
      const sorted = sortValues(itemCounts);
      const actualMinMultiplied = multiMinThree(sorted);
      expect(actualMinMultiplied).toEqual(sampleAnswer);
    });
  });
}
