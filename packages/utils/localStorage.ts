/**
 * Utility function to get an item from local storage.
 * @param {string} key - The key of the item to retrieve.
 * @returns {any} The parsed value of the item, or null if not found.
 */
export const getLocalStorageItem = <T>(key: string): T | null => {
  const item = localStorage.getItem(key);
  if (item) {
    try {
      return JSON.parse(item);
    } catch (error) {
      console.error(
        `Error parsing local storage item with key "${key}":`,
        error,
      );
      return null;
    }
  }
  return null;
};

/**
 * Utility function to set an item in local storage.
 * @param {string} key - The key of the item to set.
 * @param {any} value - The value to store, will be stringified.
 */
export const setLocalStorageItem = (key: string, value: any): void => {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (error) {
    console.error(`Error setting local storage item with key "${key}":`, error);
  }
};

/**
 * Utility function to remove an item from local storage.
 * @param {string} key - The key of the item to remove.
 */
export const removeLocalStorageItem = (key: string): void => {
  try {
    localStorage.removeItem(key);
  } catch (error) {
    console.error(
      `Error removing local storage item with key "${key}":`,
      error,
    );
  }
};
