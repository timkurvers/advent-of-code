export const noop = (value) => value;
export const append = (value, operand) => value * 10 + operand;
export const mult = (value, operand) => value * operand;
export const div = (value, operand) => (value / operand) | 0;
export const transform = (value, from, to) => Number(value.toString().replaceAll(from, to));
export const oct = (value) => Number(value.toString(8));
export const bksp = (value) => Number(value.toString().slice(0, -1));
