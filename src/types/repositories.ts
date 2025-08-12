import { User, Team, Player, Match, News, Comment } from './models';

export interface UserRepository {
  getUserById(id: number): Promise<User | null>;
  createUser(user: User): Promise<void>;
  updateUser(id: number, user: Partial<User>): Promise<void>;
  deleteUser(id: number): Promise<void>;
}

export interface TeamRepository {
  getAllTeams(): Promise<Team[]>;
  getTeamById(id: number): Promise<Team | null>;
}

export interface PlayerRepository {
  getAllPlayers(): Promise<Player[]>;
  getPlayerById(id: number): Promise<Player | null>;
}

export interface MatchRepository {
  getAllMatches(): Promise<Match[]>;
  getMatchById(id: number): Promise<Match | null>;
}

export interface NewsRepository {
  getAllNews(): Promise<News[]>;
  getNewsById(id: number): Promise<News | null>;
}

export interface CommentRepository {
  getCommentsByNewsId(newsId: number): Promise<Comment[]>;
  addComment(comment: Comment): Promise<void>;
}