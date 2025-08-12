/* Connection pool configuration */
export const CONNECTION_POOL_CONFIG = {
  max: 20, // Maximum number of connections in the pool
  min: 4, // Minimum number of connections in the pool
  idleTimeoutMillis: 30000, // Time in milliseconds before a connection is considered idle
  connectionTimeoutMillis: 2000, // Time in milliseconds to wait for a connection before timing out
  ssl: process.env.DB_SSL === 'true' // Use SSL for connections if environment variable is set
};