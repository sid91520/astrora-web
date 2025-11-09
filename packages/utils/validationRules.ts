/**
 * A collection of validation rules represented as regular expressions.
 * These rules can be used to validate various input formats.
 */
export const validationRules = {
  /**
   * Validates a 10-digit mobile number starting with digits 6-9.
   * Example: "9876543210"
   */
  mobileNumber: "^[6-9][0-9]{9}$",

  /**
   * Validates an alphanumeric string (letters and numbers) with spaces allowed.
   * Example: "abc123 XYZ"
   */
  alphanumeric: "^[a-zA-Z0-9 ]*$",

  /**
   * Validates an alphanumeric string with specific special characters allowed.
   * Allowed characters: / ' : & - + . ( )
   * Example: "abc123 /'&-+.()"
   */
  alphanumericWithSpecialChars: "^[a-zA-Z0-9 /':&\\-+.()]*$",

  /**
   * Validates a numeric string (digits only).
   * Example: "123456"
   */
  numeric: "^[0-9]*$",
};
