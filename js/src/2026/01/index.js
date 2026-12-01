import { identity, multiply, solution } from '../../utils/index.js';

const parse = (input) => {
  const ids = input.trim().split('\n').map(Number);
  const groups = Object.values(Object.groupBy(ids, identity));
  groups.sort((a, b) => b.length - a.length);
  return groups;
};

export const partOne = solution((input) => {
  const groups = parse(input);
  return multiply(groups.slice(0, 3).map((group) => group[0]));
});

export const partTwo = solution((input) => {
  const groups = parse(input);
  return multiply(groups.slice(-3).map((group) => group[0]));
});
