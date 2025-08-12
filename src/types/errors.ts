/* Error types */

/**
 * Represents a validation error in the system.
 */
export interface ValidationError {
  field: string;
  message: string;
}

/**
 * Represents a general error in the application.
 */
export interface AppError {
  message: string;
  code: number;
  details?: string;
}