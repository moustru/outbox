import { Module } from '@nestjs/common';
import { DbModule } from 'src/common/db/db.module';
import { AppService } from './app.service';

@Module({
  imports: [DbModule],
  controllers: [],
  providers: [AppService],
})
export class AppModule {}
