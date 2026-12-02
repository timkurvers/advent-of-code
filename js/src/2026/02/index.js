/* eslint-disable no-cond-assign */

import { CircularLinkedList, solution } from '../../utils/index.js';

const parse = (input) => input.trim();

const START = CircularLinkedList.from('roygbv');

const traverse = (program) => {
  let distance = 0;
  let current = START;
  for (const op of program) {
    do {
      current = current.next;
      distance += 1;
    } while (current.value !== op);
  }
  return distance;
};

export const partOne = solution((input) => {
  const program = parse(input);
  return traverse(program);
});

export const partTwo = solution((input) => {
  const program = parse(input);

  const candidates = program.split('');

  let rewritten = '';
  let current = START;
  while (candidates.length) {
    let candidate = current;
    do {
      const index = candidates.indexOf(candidate.value);
      if (index !== -1) {
        rewritten += candidate.value;
        candidates.splice(index, 1);
        break;
      }
    } while ((candidate = candidate.prev));

    current = candidate;
  }

  return traverse(rewritten);
});
