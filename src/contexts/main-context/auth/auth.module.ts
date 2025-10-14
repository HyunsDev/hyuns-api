import { Global, Module } from '@nestjs/common';

import { AuthController } from './interface/auth.controller';
import { AuthService } from './app/auth.service';
import { GoogleOAuthService } from './app/googleOAuth.service';
import { OAuthService } from './app/oAuth.service';
import { TokenService } from './app/token.service';
import { PrismaModule } from 'src/prisma/prisma.module';

@Global()
@Module({
  imports: [PrismaModule],
  controllers: [AuthController],
  providers: [AuthService, TokenService, OAuthService, GoogleOAuthService],
  exports: [AuthService, TokenService],
})
export class AuthModule {}
