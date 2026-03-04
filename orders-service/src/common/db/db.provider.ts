import { ConfigService } from '@nestjs/config';
import { SEQUELIZE } from './db.constants';
import { Sequelize } from 'sequelize-typescript';
import { OrderModel } from 'src/app/order/models/order.model';

export const DbProvider = {
  provide: SEQUELIZE,
  inject: [ConfigService],
  useFactory: async (config: ConfigService) => {
    const isDev = config.getOrThrow('NODE_ENV') === 'development';

    const sequelize = new Sequelize({
      dialect: 'postgres',
      host: config.getOrThrow('DB_HOST'),
      port: config.getOrThrow('DB_PORT'),
      username: config.getOrThrow('POSTGRES_USER'),
      password: config.getOrThrow('POSTGRES_PASSWORD'),
      database: config.getOrThrow('POSTGRES_DB'),
    });

    sequelize.addModels([OrderModel]);

    if (isDev) {
      await sequelize.query('DISCARD ALL;');

      await sequelize.sync();
    }

    return sequelize;
  },
};
