import { PaginationResBaseDto } from 'src/shared/dtos/PaginationResDtoBase';
import { UserDto } from './UserDto';

export class ListUsersResDto implements PaginationResBaseDto<UserDto> {
  data: UserDto[];
  meta: {
    page: number;
    take: number;
    totalItems: number;
    totalPages: number;
  };

  constructor(
    users: UserDto[],
    pagination: {
      page: number;
      take: number;
      totalItems: number;
      totalPages: number;
    },
  ) {
    this.data = users;
    this.meta = pagination;
  }
}
