export const isArraysEqual = (arr1: any[], arr2: any[]): boolean => {
  if (!arr1 || !arr2) return false;
  if (arr1.length !== arr2.length) return false;
  for (const element of arr1) {
    if (!arr2.includes(element)) {
      return false;
    }
  }
  return true;
};
