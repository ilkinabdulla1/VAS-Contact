export const isInArray = (param, key, array) => {
  const found = array.find((i) => i[`${key}`] == param);

  if (!found) {
    return false;
  }

  return found;
};
