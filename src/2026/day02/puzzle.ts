
import * as h from "../../utils/helpers.js";
const initData = (await h.readData("./src/2026/day02/input.txt")) as string;

// known variables
const pattern = 'roygbv'.split('');

// functions
const runSimpleProgram = (program): number[] => {
  const programSteps = program.split('');
  let counts: number[] = [];
  let currentPos = 0;

  for (let i = 0; i < programSteps.length; i++) {
    const stepIndex = pattern.indexOf(programSteps[i]);
    const diff = stepIndex - currentPos;
    if (diff > 0) {
      counts.push(diff);
      currentPos = stepIndex;
    } else if (diff === 0) {
      counts.push(6);
    } else {
      const remainder = pattern.length - 1 - currentPos;
      const total = remainder + stepIndex + 1;
      counts.push(total);
      currentPos = stepIndex;
    }
  }
  return counts;
}

const runMaxProgram = (program): number[] => {
  const programSteps = program.split('');
  let counts: number[] = [];
  let currentPos = pattern[0];

  // all the r's * 6; then dist from r to the next letter; then next letter * 6 (but minus one letter since we moved); repeat until done
  const groupedSteps = programSteps.sort((a, b) => (pattern.indexOf(a) - pattern.indexOf(b)));

  // they sort but in pattern order; so want to process all the r, then find the farthest one;
  // r, r, no more r = dist r-y, dist r-b, b is farther it wins, record r-b
  // b, no more b = dist b-y, record b-y, y




  return counts;
}

// part 1 logic
const steps = runSimpleProgram(initData);
const sum = h.sumNumberArray(steps);
console.log(`part 1: ${sum}`)

// part 2 logic
// console.log(`part 2: ${}`)

// tests
if (import.meta.vitest) {
  const { describe, it, expect } = import.meta.vitest;

  describe('part 1 test cases', () => {
    const sampleInput = ['obbvb', 'roygbv', 'vbgyor', 'vvvvvv'];
    const sampleAnswers = [16, 11, 30, 35];

    it("solves part 1", () => {
      sampleInput.map((program, idx) => {
        const dists = runSimpleProgram(program);
        const answer = h.sumNumberArray(dists);
        expect(answer).toEqual(sampleAnswers[idx]);
      })
    });
  });

  describe('part 2 test cases', () => {
    const sampleInput = ['rybryb', 'vrvbvg', 'groovyyoyo', 'roygbvroygbvroygbv'];
    const sampleAnswers = [32, 33, 55, 103];

    it("solves part 2", () => {
      sampleInput.map((program, idx) => {
        const maxDists = runMaxProgram(program);
        console.log(maxDists);
        const answer = h.sumNumberArray(maxDists);
        console.log(answer);
        expect(answer).toEqual(sampleAnswers[idx])
      })
    });
  });
}
