export type User = {
  id: number;
  username: string;
  password_hash: string;
  email: string;
  favorite_team: number;
  created_at: Date;
};

export type Team = {
  id: number;
  name: string;
  logo_url: string;
  stadium: string;
  manager: string;
};

export type Player = {
  id: number;
  name: string;
  team_id: number;
  position: string;
  nationality: string;
  age: number;
};

export type Match = {
  id: number;
  home_team: number;
  away_team: number;
  date: Date;
  home_score: number;
  away_score: number;
};

export type News = {
  id: number;
  title: string;
  content: string;
  author: string;
  published_at: Date;
};

export type Comment = {
  id: number;
  user_id: number;
  news_id: number;
  content: string;
  created_at: Date;
};