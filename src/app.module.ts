import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { PrismaModule } from './prisma/prisma.module';
import { NotionModule } from './contexts/main-context/notion/notion.module';
import { UserModule } from './contexts/main-context/user/user.module';
import { AuthModule } from './contexts/main-context/auth/auth.module';

@Module({
  imports: [PrismaModule, NotionModule, AuthModule, UserModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
