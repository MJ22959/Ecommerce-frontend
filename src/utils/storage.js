export function readSavedValue(key, fallback, isValid) {
  const savedValue = localStorage.getItem(key);
  if (!savedValue) return fallback;

  try {
    const parsedValue = JSON.parse(savedValue);
    return isValid(parsedValue) ? parsedValue : fallback;
  } catch (error) {
    if (error instanceof SyntaxError) {
      console.warn(`Could not read saved ${key} data. Using defaults.`, error);
      return fallback;
    }
    throw error;
  }
}
