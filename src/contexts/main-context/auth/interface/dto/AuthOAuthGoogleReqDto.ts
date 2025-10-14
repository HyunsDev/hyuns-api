import { IsString } from 'class-validator';

export class AuthOAuthGoogleReqDto {
  @IsString()
  readonly code: string;

  @IsString()
  readonly callbackUrl: string;
}
