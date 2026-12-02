import type { PathLike } from "node:fs";
import type { FileHandle } from "node:fs/promises";
import { readFile } from "node:fs/promises";

// Reads puzzle input and returns the data as a string
export async function readData(file: PathLike | FileHandle) {
  try {
    const data = await readFile(file, { encoding: "utf8" });
    return data;
  } catch (err) {
    console.log(err);
  }
}

// Returns a sum from an array of numbers
export function sumNumberArray(numArr: number[]) {
  return numArr.reduce((first, second) => {
    return first + second;
  }, 0);
}

export function splitNewLines(data: string) {
  return data.split(/\r\n|\n/g);
} 

export function isInBounds(
  row: number,
  col: number,
  maxRow: number,
  maxCol: number
) {
  const rowInBounds = row >= 0 && row < maxRow;
  const colInBounds = col >= 0 && col < maxCol;
  return rowInBounds && colInBounds;
}

export function countArrayItems(list: string[] | number[]) {
  const counts: Map<string | number, number> = new Map();

  list.forEach((item) => {
    const prev = counts.get(item);
    if (!prev) {
      counts.set(item, 1);
    } else {
      counts.set(item, prev + 1);
    }
  })
  return counts;
}
