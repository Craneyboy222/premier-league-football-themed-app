/* Form configuration */
export const FORM_CONFIG = {
  maxUsernameLength: 30, // Maximum length for usernames
  maxPasswordLength: 100, // Maximum length for passwords
  passwordComplexity: /(?=.*[0-9])(?=.*[a-z])(?=.*[A-Z]).{8,}/, // Password must contain a number, lowercase and uppercase letter and be at least 8 characters
  emailPattern: /^[^@\s]+@[^@\s]+\.[^@\s]+$/,
  commentMaxLength: 500, // Maximum length for comments
  validationMessages: {
    required: 'This field is required.',
    invalidEmail: 'Please enter a valid email address.',
    passwordMismatch: 'Passwords do not match.',
    tooShort: 'Input is too short.',
    tooLong: 'Input is too long.'
  }
};