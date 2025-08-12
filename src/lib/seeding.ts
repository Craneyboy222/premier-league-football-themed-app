import { seedDatabase } from '../utils/seeding';

const seedData = [
  { text: 'INSERT INTO teams (name, logo_url, stadium, manager) VALUES ($1, $2, $3, $4)', params: ['Team A', 'url', 'Stadium A', 'Manager A'] },
  { text: 'INSERT INTO players (name, team_id, position, nationality, age) VALUES ($1, $2, $3, $4, $5)', params: ['Player A', 1, 'Forward', 'Country A', 25] },
  { text: 'INSERT INTO matches (home_team, away_team, date, home_score, away_score) VALUES ($1, $2, $3, $4, $5)', params: [1, 2, new Date(), 2, 1] },
  { text: 'INSERT INTO news (title, content, author) VALUES ($1, $2, $3)', params: ['Title A', 'Content A', 'Author A'] }
];

export const runSeeding = async () => {
  try {
    await seedDatabase(seedData);
  } catch (error) {
    console.error('Seeding error:', error);
  }
};