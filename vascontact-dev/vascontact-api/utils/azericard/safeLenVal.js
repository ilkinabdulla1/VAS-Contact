function safeLenVal(val) {
  if (val === undefined || val === null) return "0";
  const str = String(val);
  return `${str.length}${str}`;
}

module.exports = { safeLenVal };
