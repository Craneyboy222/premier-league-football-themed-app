/* Constraints migration */

ALTER TABLE users ADD CONSTRAINT fk_users_favorite_team FOREIGN KEY (favorite_team) REFERENCES teams(id);
ALTER TABLE players ADD CONSTRAINT chk_players_age CHECK (age > 0);
ALTER TABLE matches ADD CONSTRAINT chk_matches_home_score CHECK (home_score >= 0);
ALTER TABLE matches ADD CONSTRAINT chk_matches_away_score CHECK (away_score >= 0);