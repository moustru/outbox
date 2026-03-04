import { Umzug, SequelizeStorage } from 'umzug';
import { Sequelize } from 'sequelize';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

export function createUmzug(sequelize: Sequelize) {
  const isDev = process.env.NODE_ENV === 'development';
  const migrationPattern = `*create-orders.${isDev ? 'ts' : 'js'}`;

  return new Umzug({
    migrations: {
      glob: join(__dirname, migrationPattern),
    },

    context: sequelize.getQueryInterface(),

    storage: new SequelizeStorage({
      sequelize,
    }),

    logger: console,
  });
}
