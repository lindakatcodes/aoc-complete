
import * as h from "../../utils/helpers.js";
const initData = (await h.readData("./src/2026/day03/input.txt")) as string;

// known variables

// functions
const checkMap = (map: string[]) => {
  const coords = map.map((row) => row.split(''));
  let count = 0;

  for (let c = 0; c < map.length; c++) {
    for (let r = 0; r < coords[c].length; r++) {
      if (coords[c][r] === '.') continue;
      const row1 = r;
      const row2 = coords[c].indexOf('#', r + 1);
      if (row2 === -1) continue;
      const dist = row2 - row1;
      if (c + dist < map.length) {
        const col1 = coords[c + dist][row1];
        const col2 = coords[c + dist][row2];
        if (col1 !== '#' || col2 !== '#') continue;
        console.log(row1, row2, col1, col2)
        count++;
      }
    }
  }
  return count;
}

// part 1 logic
// console.log(`part 1: ${}`)

// part 2 logic
// console.log(`part 2: ${}`)

// tests
if (import.meta.vitest) {
  const { describe, it, expect } = import.meta.vitest;

  describe('part 1 test cases', () => {
    const sampleInput = [
      ['#...#',
        '.....',
        '.....',
        '.....',
        '#...#'],
      ['#.###',
        '.##.#',
        '##.##',
        '.#.#.',
        '.##.#'],
      ['#...#',
        '.....',
        '..#.#',
        '.....',
        '#.#.#'],
      ['#.#.#',
        '.....',
        '#.#.#',
        '.....',
        '#.#.#'],
      ['#####',
        '#####',
        '#####',
        '#####',
        '#####']
    ];
    const sampleAnswers = [1, 1, 2, 5, 30];

    it("solves part 1", () => {
      sampleInput.forEach((map, idx) => {
        const treeCount = checkMap(map);
        expect(treeCount).toEqual(sampleAnswers[idx]);
      })
    });
  });

  describe.todo('part 2 test cases', () => {
    const sampleInput = [];
    const sampleAnswers = [];

    it("solves part 2", () => { });
  });
}
