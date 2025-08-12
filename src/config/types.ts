/* TypeScript types */
export interface User {
  id: number;
  username: string;
  email: string;
  favoriteTeam?: number;
  createdAt: Date;
}

export interface Team {
  id: number;
  name: string;
  logoUrl?: string;
  stadium?: string;
  manager?: string;
}

export interface Player {
  id: number;
  name: string;
  teamId: number;
  position: string;
  nationality?: string;
  age?: number;
}

export interface Match {
  id: number;
  homeTeam: number;
  awayTeam: number;
  date: Date;
  homeScore?: number;
  awayScore?: number;
}

export interface News {
  id: number;
  title: string;
  content: string;
  author?: string;
  publishedAt: Date;
}

export interface Comment {
  id: number;
  userId: number;
  newsId: number;
  content: string;
  createdAt: Date;
}