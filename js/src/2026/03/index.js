import { Grid, solution } from '../../utils/index.js';

const TREE = '#';

const isTree = (point) => point?.value === TREE;

const parse = (input) => Grid.from(input);

const findSquares = (grid, { rotate = false } = {}) => {
  let count = 0;
  const seen = new Set();
  for (const tl of grid) {
    if (!isTree(tl)) continue;

    const { x, y } = tl;

    for (let dx = 0; dx <= grid.maxX - x; ++dx) {
      for (let dy = 0; dy <= (rotate ? grid.maxY - y : 0); ++dy) {
        if (dx === 0 && dy === 0) continue;

        const tr = grid.getPoint(x + dx, y + dy);
        if (!isTree(tr) || seen.has(tr)) continue;

        const br = grid.getPoint(tr.x - dy, tr.y + dx);
        if (!isTree(br) || seen.has(br)) continue;

        const bl = grid.getPoint(x - dy, y + dx);
        if (!isTree(bl) || seen.has(bl)) continue;

        seen.add(tl, tr, bl, br);

        ++count;
      }
    }
  }
  return count;
};

export const partOne = solution.inefficient((input) => {
  const grid = parse(input);
  return findSquares(grid);
});

export const partTwo = solution.inefficient((input) => {
  const grid = parse(input);
  return findSquares(grid, { rotate: true });
});
