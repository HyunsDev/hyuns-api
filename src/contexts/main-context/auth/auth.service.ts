import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';

import { TokenService } from './token.service';
import { PrismaService } from 'src/prisma/prisma.service';
import { Prisma } from '@prisma/client';

@Injectable()
export class AuthService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly tokenService: TokenService,
  ) {}

  async getUserById(id: string) {
    return await this.prisma.user.findUnique({
      where: { id },
    });
  }

  async createUser(name: string, email: string, profileImage: string) {
    try {
      return await this.prisma.user.create({
        data: {
          name: name,
          email,
          profileImageUrl: profileImage,
          role: '',
        },
      });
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

  async issueToken(userId: string) {
    const user = await this.getUserById(userId);
    if (!user) {
      throw new NotFoundException({
        code: 'USER_NOT_FOUND',
        message: 'User not found',
        statusCode: 404,
      });
    }

    const userToken = await this.tokenService.generateUserToken(user.id, {
      ip: '',
      userAgent: 'ADMIN_ISSUED_TOKEN',
    });

    return userToken;
  }
}
