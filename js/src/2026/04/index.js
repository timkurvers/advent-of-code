/* eslint-disable no-labels */

import { solution } from '../../utils/index.js';

const UNKNOWN = '?';

const parse = (input) =>
  input
    .trim()
    .split('\n')
    .map((line) => line.split(''));

const repair = (barcode) => {
  for (let length = 1; length <= barcode.length; ++length) {
    const chunk = barcode.slice(0, length);

    let match = true;
    next: for (let cursor = 0; cursor < barcode.length / length; ++cursor) {
      const slice = barcode.slice(cursor * length, (cursor + 1) * length);

      for (let i = 0; i < slice.length; ++i) {
        // Fill up chunk when encountering valid character
        if (chunk[i] === UNKNOWN) {
          chunk[i] = slice[i];
        }

        // Will likely encounter the right character in a later slice
        if (slice[i] === UNKNOWN) {
          continue;
        }

        if (slice[i] !== chunk[i]) {
          match = false;
          break next;
        }
      }
    }

    if (match) {
      return chunk;
    }
  }

  return null;
};

export const partOne = solution((input) => {
  const barcodes = parse(input);

  let sum = 0;
  for (const barcode of barcodes) {
    const chunk = repair(barcode);
    sum += chunk.length;
  }
  return sum;
});

export const partTwo = solution((input) => {
  const barcode = parse(input).reduce((arr, inner) => arr.concat(inner));
  const chunk = repair(barcode);
  return chunk.length;
});
