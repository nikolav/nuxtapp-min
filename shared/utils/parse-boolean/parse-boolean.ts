import isString_ from "lodash-es/isString";
import isNumber_ from "lodash-es/isNumber";

const FALSE_STRINGS = <string[]>["FALSE", "NO", "0"];

const uc = Function.prototype.call.bind(String.prototype.toLocaleUpperCase);

export const parseBoolean = (
  x: any,
  false_strings = FALSE_STRINGS,
): boolean => {
  if (true === x) return true;
  if (!x) return false;
  if (!isString_(x) && !isNumber_(x)) return false;

  return !false_strings.map(uc).includes(String(x).toLocaleUpperCase().trim());
};
