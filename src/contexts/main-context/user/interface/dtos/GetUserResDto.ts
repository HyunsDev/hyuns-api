import { UserDto } from './UserDto';

export class GetUserResDto {
  user: UserDto;

  constructor(user: UserDto) {
    this.user = user;
  }
}
