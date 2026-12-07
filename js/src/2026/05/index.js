import { cast, dfor, solution, sum } from '../../utils/index.js';

import * as operations from './operations.js';

const BUTTON_MATCHER = /\[(?<op>\*|\/|oct|bksp)?(?<value>\d)?(?:->(?<to>\d))?\]/g;

const parse = (input) => {
  const buttons = [{ op: operations.noop }];
  for (const match of input.matchAll(BUTTON_MATCHER)) {
    const { groups } = match;

    let op = operations[groups.op] ?? operations.append;
    if (groups.op === '/') op = operations.div;
    if (groups.op === '*') op = operations.mult;

    const value = cast(groups.value);
    if (groups.to) {
      buttons.push({ op: operations.transform, value, to: cast(groups.to) });
    } else {
      buttons.push({ op, value });
    }
  }
  return buttons;
};

const exec = (entries) => {
  let value = 0;
  for (const entry of entries) {
    value = entry.op(value, entry.value, entry.to);
  }
  return value;
};

export const partOne = solution((input) => {
  const buttons = parse(input);

  const config = { min: 0, max: buttons.length - 1 };

  const results = new Set();
  for (const variant of dfor([config, config, config])) {
    const sequence = variant.map((index) => buttons[index]);
    const result = exec(sequence);
    results.add(result);
  }

  return sum(Array.from(results));
});
