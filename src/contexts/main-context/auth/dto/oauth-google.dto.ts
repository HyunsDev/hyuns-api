import { IsString } from 'class-validator';

export class OAuthGoogleDto {
  @IsString()
  readonly code: string;

  @IsString()
  readonly callbackUrl: string;
}
