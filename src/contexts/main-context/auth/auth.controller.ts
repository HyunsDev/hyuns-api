import { Body, Controller, Headers, Ip, Post } from '@nestjs/common';

import { AuthService } from './auth.service';
import { Role } from './decorators';
import { IssueTokenReqDto } from './dto/IssueToken.req.dto';
import { OAuthGoogleDto } from './dto/oauth-google.dto';
import { OAuthService } from './oAuth.service';

@Controller('auth')
export class AuthController {
  constructor(
    private readonly oAuthService: OAuthService,
    private readonly authService: AuthService,
  ) {}

  @Post('/oauth/google')
  async oAuthGoogle(
    @Body() oAuthGoogleDto: OAuthGoogleDto,
    @Ip() ip: string,
    @Headers('user-agent') userAgent: string,
  ) {
    const token = await this.oAuthService.authenticate(
      'google',
      oAuthGoogleDto.code,
      oAuthGoogleDto.callbackUrl,
      {
        ip,
        userAgent,
      },
    );
    return {
      token,
    };
  }

  @Post('issue-token')
  @Role('admin')
  async issueToken(@Body() dto: IssueTokenReqDto) {
    const token = await this.authService.issueToken(dto.userId);
    return {
      token,
    };
  }
}
