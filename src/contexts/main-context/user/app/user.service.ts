import { BadRequestException, Injectable } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { Prisma, User } from '@prisma/client';
import { PaginationEntities } from 'src/shared/types/PaginationedEntites';
import { UpdateUserReqDto } from '../interface/dtos/UpdateUserReqDto';

@Injectable()
export class UserService {
  constructor(private readonly prisma: PrismaService) {}

  async getUser(id: string): Promise<User | undefined> {
    return this.prisma.user.findUnique({ where: { id } });
  }

  async listUsers({
    page = 1,
    take = 10,
  }: {
    page?: number;
    take?: number;
  }): Promise<PaginationEntities<User>> {
    const users = await this.prisma.user.findMany({
      where: {},
      skip: page && take ? (page - 1) * take : undefined,
    });
    const total = await this.prisma.user.count();
    return {
      data: users,
      meta: {
        page,
        take,
        totalItems: total,
        totalPages: Math.ceil(total / take),
      },
    };
  }

  async updateUser(userId: string, data: UpdateUserReqDto): Promise<User> {
    try {
      const user = this.prisma.user.update({
        where: {
          id: userId,
        },
        data: {
          name: data.name,
          profileImageUrl: data.profileImageUrl,
        },
      });
      return user;
    } catch (e) {
      if (e instanceof Prisma.PrismaClientKnownRequestError) {
        if (e.code === 'P2002') {
          console.error('Unique constraint violation:', e.meta?.target);
          throw new BadRequestException({
            code: 'USERNAME_ALREADY_EXISTS',
            message: 'Username already exists',
            statusCode: 400,
          });
        }
      } else {
        throw e;
      }
    }
  }

  async deleteUser(userId: string): Promise<User> {
    return this.prisma.user.delete({
      where: {
        id: userId,
      },
    });
  }
}
