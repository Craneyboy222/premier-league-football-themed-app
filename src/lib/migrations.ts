export const migrations = [
  {
    name: 'Create users table',
    query: `CREATE TABLE IF NOT EXISTS users (id SERIAL PRIMARY KEY, username VARCHAR(255) UNIQUE NOT NULL, password_hash VARCHAR(255) NOT NULL, email VARCHAR(255) UNIQUE NOT NULL, favorite_team INT, created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP);`
  },
  {
    name: 'Create teams table',
    query: `CREATE TABLE IF NOT EXISTS teams (id SERIAL PRIMARY KEY, name VARCHAR(255) NOT NULL, logo_url VARCHAR(255), stadium VARCHAR(255), manager VARCHAR(255));`
  },
  {
    name: 'Create players table',
    query: `CREATE TABLE IF NOT EXISTS players (id SERIAL PRIMARY KEY, name VARCHAR(255) NOT NULL, team_id INT REFERENCES teams(id), position VARCHAR(50), nationality VARCHAR(50), age INT);`
  },
  {
    name: 'Create matches table',
    query: `CREATE TABLE IF NOT EXISTS matches (id SERIAL PRIMARY KEY, home_team INT REFERENCES teams(id), away_team INT REFERENCES teams(id), date TIMESTAMP, home_score INT, away_score INT);`
  },
  {
    name: 'Create news table',
    query: `CREATE TABLE IF NOT EXISTS news (id SERIAL PRIMARY KEY, title VARCHAR(255) NOT NULL, content TEXT, author VARCHAR(255), published_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP);`
  },
  {
    name: 'Create comments table',
    query: `CREATE TABLE IF NOT EXISTS comments (id SERIAL PRIMARY KEY, user_id INT REFERENCES users(id), news_id INT REFERENCES news(id), content TEXT, created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP);`
  }
];
