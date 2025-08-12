/* Authentication types */

/**
 * Payload for user login requests.
 */
export interface LoginRequest {
  username: string;
  password: string;
}

/**
 * Response format for authentication requests.
 */
export interface AuthResponse {
  token: string;
  expiresIn: number;
}