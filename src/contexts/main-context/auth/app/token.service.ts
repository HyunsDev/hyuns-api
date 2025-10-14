import { Injectable } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { v4 } from 'uuid';

@Injectable()
export class TokenService {
  constructor(private readonly prisma: PrismaService) {}

  public async generateUserToken(
    userId: string,
    device: {
      userAgent: string;
      ip: string;
    },
  ) {
    const token = v4();
    await this.prisma.device.create({
      data: {
        user: {
          connect: {
            id: userId,
          },
        },
        name: '내 기기',
        token,
        userAgent: device.userAgent,
        ip: device.ip,
      },
    });
    return token;
  }

  public async verifyToken(token: string) {
    const device = await this.prisma.device.findFirst({
      where: {
        token: token,
      },
      include: {
        user: true,
      },
    });

    if (!device || !device.user) {
      return {
        isValid: false,
      };
    }
    return {
      isValid: true,
      device,
    };
  }
}
