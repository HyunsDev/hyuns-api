import {
  Controller,
  Post,
  Body,
  Get,
  Param,
  Put,
  Delete,
} from '@nestjs/common';
import { UserService } from '../app/user.service';
import { GetUserResDto } from './dtos/GetUserResDto';
import { GetUserReqDto } from './dtos/GetUserReqDto';
import { UserDto } from './dtos/UserDto';
import { ListUsersResDto } from './dtos/ListUsersResDto';
import { ListUsersReqDto } from './dtos/ListUsersReqDto';
import { UpdateUserResDto } from './dtos/UpdateUserResDto';
import { UpdateUserReqDto } from './dtos/UpdateUserReqDto';

@Controller('users')
export class UserController {
  constructor(private readonly userService: UserService) {}

  @Get()
  async listUsers(@Param() param: ListUsersReqDto): Promise<ListUsersResDto> {
    const users = await this.userService.listUsers({
      page: param.page,
      take: param.take,
    });
    return new ListUsersResDto(UserDto.fromMany(users.data), users.meta);
  }

  @Get(':userId')
  async getUser(@Param('userId') userId: string): Promise<GetUserResDto> {
    const user = await this.userService.getUser(userId);
    return new GetUserResDto(user ? UserDto.from(user) : null);
  }

  @Put(':userId')
  async updateUser(
    @Param('userId') userId: string,
    @Body() body: UpdateUserReqDto,
  ): Promise<UpdateUserResDto> {
    const user = await this.userService.updateUser(userId, body);
    return new UpdateUserResDto(user ? UserDto.from(user) : null);
  }

  @Delete(':userId')
  async deleteUser(@Param('userId') userId: string): Promise<void> {
    await this.userService.deleteUser(userId);
  }
}
