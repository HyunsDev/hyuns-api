import { Global, Module } from '@nestjs/common';

import { AuthController } from './auth.controller';
import { AuthService } from './auth.service';
import { GoogleOAuthService } from './googleOAuth.service';
import { OAuthService } from './oAuth.service';
import { TokenService } from './token.service';
import { PrismaModule } from 'src/prisma/prisma.module';

@Global()
@Module({
  imports: [PrismaModule],
  controllers: [AuthController],
  providers: [AuthService, TokenService, OAuthService, GoogleOAuthService],
  exports: [AuthService, TokenService],
})
export class AuthModule {}
