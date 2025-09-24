import { IsString } from 'class-validator';

export class IssueTokenReqDto {
  @IsString()
  userId: string;
}
