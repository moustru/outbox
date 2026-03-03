import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { SEQUELIZE } from './db.constants';
import { DbProvider } from './db.provider';

@Module({
  imports: [
    ConfigModule.forRoot({ envFilePath: ['.env.development.local', '.env'] }),
  ],
  providers: [DbProvider],
  exports: [DbProvider, SEQUELIZE],
})
export class DbModule {}
