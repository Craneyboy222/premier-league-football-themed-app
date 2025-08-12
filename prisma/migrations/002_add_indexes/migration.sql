/* Indexes migration */

CREATE INDEX idx_users_email ON users(email);
CREATE INDEX idx_users_username ON users(username);
CREATE INDEX idx_teams_name ON teams(name);
CREATE INDEX idx_players_team_id ON players(team_id);
CREATE INDEX idx_matches_date ON matches(date);
CREATE INDEX idx_news_published_at ON news(published_at);
CREATE INDEX idx_comments_news_id ON comments(news_id);