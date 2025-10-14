import { Injectable } from '@nestjs/common';
import { google } from 'googleapis';

import { OAuthProfile } from './oAuth.service';

@Injectable()
export class GoogleOAuthService {
  async getProfile(code: string, callbackUrl: string): Promise<OAuthProfile> {
    const oAuth2Client = new google.auth.OAuth2(
      process.env.GOOGLE_CLIENT_ID,
      process.env.GOOGLE_CLIENT_PASSWORD,
      callbackUrl,
    );

    oAuth2Client.setCredentials({
      access_token: code,
    });

    const oauth2 = google.oauth2({
      auth: oAuth2Client,
      version: 'v2',
    });

    const userProfileRes = await oauth2.userinfo.get();
    const userProfile = userProfileRes.data;

    return {
      email: userProfile.email,
      name: userProfile.name,
      picture: userProfile.picture,
      provider: 'google',
      providerUserId: userProfile.id,
    };
  }
}
