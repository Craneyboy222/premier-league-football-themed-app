import { Pool } from 'pg';

// Database connection pooling optimization
export const pool = new Pool({
  max: 20, // Increase max pool size
  idleTimeoutMillis: 30000, // Close idle clients after 30 seconds
  connectionTimeoutMillis: 2000, // Return an error after 2 seconds if connection could not be established
});

// Function to optimize queries with indexing
export const optimizeQueries = async (client: Pool) => {
  await client.query('CREATE INDEX IF NOT EXISTS idx_user_favorite_team ON users(favorite_team);');
  await client.query('CREATE INDEX IF NOT EXISTS idx_match_date ON matches(date);');
  // Add more indexes as needed
};