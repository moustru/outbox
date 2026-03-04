import { Sequelize } from 'sequelize-typescript';
import { createUmzug } from './umzug.mjs';

const sequelize = new Sequelize({
  dialect: 'postgres',
  host: process.env.DB_HOST,
  port: Number(process.env.DB_PORT),
  username: process.env.POSTGRES_USER,
  password: process.env.POSTGRES_PASSWORD,
  database: process.env.POSTGRES_DB,
  logging: false,
});

const umzug = createUmzug(sequelize);

try {
  await sequelize.authenticate();
  console.log('Database connected successfully');

  const pending = await umzug.pending();
  console.log(`Pending migrations: ${pending.length}`);

  if (pending.length > 0) {
    console.log(
      'Running migrations:',
      pending.map((m) => m.name),
    );
    const executed = await umzug.up();
    console.log(`Executed ${executed.length} migrations`);
  } else {
    console.log('No pending migrations');
  }
} catch (error) {
  console.error('Migration failed:', error);
  process.exit(1);
} finally {
  await sequelize.close();
}
