import { Body, Controller, Headers, Ip, Post } from '@nestjs/common';

import { AuthService } from '../app/auth.service';
import { AuthOAuthGoogleReqDto } from './dto/AuthOAuthGoogleReqDto';
import { OAuthService } from '../app/oAuth.service';
import { AuthOAuthGoogleResDto } from './dto/AuthOAuthGoogleResDto';

@Controller('auth')
export class AuthController {
  constructor(private readonly oAuthService: OAuthService) {}

  @Post('/oauth/google')
  async authOAuthGoogle(
    @Body() oAuthGoogleDto: AuthOAuthGoogleReqDto,
    @Ip() ip: string,
    @Headers('user-agent') userAgent: string,
  ): Promise<AuthOAuthGoogleResDto> {
    const token = await this.oAuthService.authenticate(
      'google',
      oAuthGoogleDto.code,
      oAuthGoogleDto.callbackUrl,
      {
        ip,
        userAgent,
      },
    );
    return new AuthOAuthGoogleResDto(token);
  }
}
