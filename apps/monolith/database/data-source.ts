import { DataSource } from 'typeorm';

export default new DataSource({
  type: 'postgres',
  host: 'localhost',
  port: 5432,
  username: 'test',
  password: 'test',
  database: 'test',
  schema: 'migrations',
  migrations: ['./migrations/*.{ts,js}'],
  migrationsTableName: 'custom_migration_table',
});
