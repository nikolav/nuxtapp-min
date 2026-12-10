export const isNumeric = (value: unknown): boolean => {
  if ("number" === typeof value) {
    return Number.isFinite(value);
  }

  if ("string" === typeof value) {
    if (0 === value.length) return false;
    const cleaned = value.trim();
    if (0 === cleaned.length) return false;
    return Number.isFinite(Number(cleaned));
  }

  return false;
};
