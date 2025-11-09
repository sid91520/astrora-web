// Type-check utility to validate data structures
export const isString = (value: any): value is string =>
  typeof value === "string";
export const isNumber = (value: any): value is number =>
  typeof value === "number";
export const isObject = (value: any): value is Record<string, any> =>
  value !== null && typeof value === "object";
