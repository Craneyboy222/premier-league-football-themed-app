/* Validation types */

/**
 * Describes a validation rule for a form field.
 */
export interface ValidationRule {
  field: string;
  rule: 'required' | 'email' | 'minLength' | 'maxLength';
  value?: number;
  message: string;
}