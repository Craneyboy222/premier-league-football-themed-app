import path from 'path';

export const migrationConfig = {
  directory: path.join(__dirname, '../migrations'),
  tableName: 'knex_migrations',
  stub: path.join(__dirname, './migration.stub'),
  loadExtensions: ['.ts']
};