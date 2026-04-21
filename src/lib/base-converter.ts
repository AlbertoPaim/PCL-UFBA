export type NumberBase = 2 | 8 | 10 | 16;

/**
 * Validates if a string is a valid number in the given base.
 */
export function isValidInBase(value: string, base: NumberBase): boolean {
  if (!value) return true; // Empty string is acceptable for input fields

  switch (base) {
    case 2:
      return /^[01]+$/.test(value);
    case 8:
      return /^[0-7]+$/.test(value);
    case 10:
      return /^[0-9]+$/.test(value);
    case 16:
      return /^[0-9A-Fa-f]+$/.test(value);
    default:
      return false;
  }
}

/**
 * Converts a valid string from a source base to a destination base.
 * Returns empty string if input is empty or invalid.
 */
export function convertBase(value: string, fromBase: NumberBase, toBase: NumberBase): string {
  if (!value || !isValidInBase(value, fromBase)) return "";
  
  // Parse to Decimal (Base 10) first
  const decimalValue = parseInt(value, fromBase);
  
  if (isNaN(decimalValue)) return "";

  // Convert to target base
  return decimalValue.toString(toBase).toUpperCase();
}
