import {
  BadRequestException,
  CanActivate,
  ExecutionContext,
  ForbiddenException,
  Injectable,
} from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { Request } from 'express';
import { Observable } from 'rxjs';

import { TokenService } from '../token.service';

@Injectable()
export class RoleGuard implements CanActivate {
  constructor(
    private tokenService: TokenService,
    private reflector: Reflector,
  ) {}

  canActivate(
    context: ExecutionContext,
  ): boolean | Promise<boolean> | Observable<boolean> {
    const request = context.switchToHttp().getRequest();
    const role =
      this.reflector.get<string>('role', context.getClass()) ||
      this.reflector.get<string>('role', context.getHandler());
    return this.validateRequest(request, role);
  }

  private async validateRequest(request: Request, role: string) {
    const JWTString = request.headers.authorization?.split('Bearer ')[1];
    if (!JWTString) {
      throw new BadRequestException({
        code: 'missing_token',
      });
    }
    const res = await this.tokenService.verifyToken(JWTString);

    if (res.isValid === false) {
      throw new BadRequestException({
        code: 'invalid_token',
      });
    }

    if (res.device.user.role !== role) {
      throw new ForbiddenException({
        code: 'invalid_role',
      });
    }
    request.client = {
      id: res.device.user.id,
      role: res.device.user.role,
      deviceId: res.device.id,
    };

    return true;
  }
}
