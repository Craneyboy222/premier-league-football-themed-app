/* Database types */

/**
 * Represents a Team entity in the system.
 */
export interface Team {
  id: number;
  name: string;
  logoUrl?: string;
  stadium?: string;
  manager?: string;
}

/**
 * Represents a Player entity in the system.
 */
export interface Player {
  id: number;
  name: string;
  teamId: number;
  position: string;
  nationality: string;
  age: number;
}

/**
 * Represents a Match entity in the system.
 */
export interface Match {
  id: number;
  homeTeamId: number;
  awayTeamId: number;
  date: Date;
  homeScore?: number;
  awayScore?: number;
}

/**
 * Represents a News Article entity in the system.
 */
export interface News {
  id: number;
  title: string;
  content: string;
  author: string;
  publishedAt: Date;
}

/**
 * Represents a Comment entity in the system.
 */
export interface Comment {
  id: number;
  userId: number;
  newsId: number;
  content: string;
  createdAt: Date;
}