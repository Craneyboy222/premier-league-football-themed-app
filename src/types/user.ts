/* User types */

/**
 * Represents a User entity in the system.
 */
export interface User {
  id: number;
  username: string;
  passwordHash: string;
  email: string;
  favoriteTeamId?: number;
  createdAt: Date;
}

/**
 * Payload for user profile update requests.
 */
export interface UserProfileUpdate {
  username?: string;
  email?: string;
  favoriteTeamId?: number;
}