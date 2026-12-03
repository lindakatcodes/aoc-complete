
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
  const programSteps: string[] = program.split('');
  const arrByDist: number[] = [];
  let currentPos = 'r';
  const seenLetters: string[] = [];

  const letterDistances = {};
  pattern.forEach((letter) => {
    switch (letter) {
      case 'r':
        letterDistances['r'] = { r: 6, o: 1, y: 2, g: 3, b: 4, v: 5 };
        break;
      case 'o':
        letterDistances['o'] = { r: 5, o: 6, y: 1, g: 2, b: 3, v: 4 };
        break;
      case 'y':
        letterDistances['y'] = { r: 4, o: 5, y: 6, g: 1, b: 2, v: 3 };
        break;
      case 'g':
        letterDistances['g'] = { r: 3, o: 4, y: 5, g: 6, b: 1, v: 2 };
        break;
      case 'b':
        letterDistances['b'] = { r: 2, o: 3, y: 4, g: 5, b: 6, v: 1 };
        break;
      case 'v':
        letterDistances['v'] = { r: 1, o: 2, y: 3, g: 4, b: 5, v: 6 };
        break;
    }
  })

  while (arrByDist.length !== programSteps.length) {
    const currMatches = programSteps.filter((step) => step === currentPos);

    if (currentPos !== 'r') currMatches.pop();

    currMatches.forEach((match) => arrByDist.push(6));

    const remainingSteps = programSteps.filter((step) => step !== currentPos && !seenLetters.includes(step));

    if (remainingSteps.length) {
      let nextLetter = currentPos;
      let nextDist = 0;
      remainingSteps.forEach((letter) => {
        const distFromCurrent = letterDistances[currentPos][letter];
        if (distFromCurrent > nextDist) {
          nextLetter = letter;
          nextDist = distFromCurrent;
        }
      })

      arrByDist.push(letterDistances[currentPos][nextLetter]);
      seenLetters.push(currentPos);
      currentPos = nextLetter;
    }
  }

  return arrByDist;
}

// part 1 logic
const steps = runSimpleProgram(initData);
const sum = h.sumNumberArray(steps);
console.log(`part 1: ${sum}`)

// part 2 logic
const improvedSteps = runMaxProgram(initData);
const improvedSum = h.sumNumberArray(improvedSteps);
console.log(`part 2: ${improvedSum}`)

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
        const answer = h.sumNumberArray(maxDists);
        expect(answer).toEqual(sampleAnswers[idx])
      })
    });
  });
}
