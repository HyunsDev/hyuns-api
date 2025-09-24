import { Type } from 'class-transformer';
import { IsNumber, IsOptional } from 'class-validator';
import { PaginationReqBaseDto } from 'src/shared/dtos/PaginationReqDtoBase';

export class ListUsersReqDto implements PaginationReqBaseDto {
  @Type(() => Number)
  @IsNumber()
  @IsOptional()
  page?: number;

  @Type(() => Number)
  @IsNumber()
  @IsOptional()
  take?: number;
}
