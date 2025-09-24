import { UserDto } from './UserDto';

export class UpdateUserResDto {
  user: UserDto;

  constructor(user: UserDto) {
    this.user = user;
  }
}
