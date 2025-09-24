import { Injectable } from '@nestjs/common';

import { AuthService } from './auth.service';
import { GoogleOAuthService } from './googleOAuth.service';
import { TokenService } from './token.service';
import { PrismaService } from 'src/prisma/prisma.service';
import { OAuth, Prisma, User } from '@prisma/client';

type OAuthProvider = 'google';
export type OAuthProfile = {
  provider: OAuthProvider;
  providerUserId: string;
  email: string;
  name: string;
  picture: string;
};

@Injectable()
export class OAuthService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly authService: AuthService,
    private readonly tokenService: TokenService,
    private readonly googleOAuthService: GoogleOAuthService,
  ) {}

  async findOneByProviderId(provider: string, providerUserId: string) {
    return await this.prisma.oAuth.findFirst({
      where: {
        provider,
        providerUserId,
      },
      include: {
        user: true,
      },
    });
  }

  async authenticate(
    provider: OAuthProvider,
    code: string,
    callbackUrl: string,
    device: {
      userAgent: string;
      ip: string;
    },
  ): Promise<string> {
    let profile: OAuthProfile;

    switch (provider) {
      case 'google':
        profile = await this.googleOAuthService.getProfile(code, callbackUrl);
        break;
    }

    const auth = await this.findOneByProviderId(
      profile.provider,
      profile.providerUserId,
    );

    const user = auth ? await this.signIn(auth) : await this.signUp(profile);

    // TODO
    const userToken = await this.tokenService.generateUserToken(
      user.id,
      device,
    );

    return userToken;
  }

  private async signUp(profile: OAuthProfile) {
    let user = await this.authService.createUser(
      profile.name,
      profile.email,
      profile.picture,
    );

    if (!user) {
      user = await this.authService.createUser(
        profile.name,
        profile.email,
        profile.picture,
      );
    }

    await this.createOAuth(profile, user);
    return user;
  }

  private async signIn(
    oAuth: Prisma.OAuthGetPayload<{ include: { user: true } }>,
  ) {
    return oAuth.user;
  }

  async createOAuth(profile: OAuthProfile, user: User) {
    const oauth = await this.prisma.oAuth.create({
      data: {
        provider: profile.provider,
        providerUserId: profile.providerUserId,
        providerUserEmail: profile.email,
        user: {
          connect: {
            id: user.id,
          },
        },
      },
    });
    return oauth;
  }
}
