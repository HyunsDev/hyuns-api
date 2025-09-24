import { SetMetadata, UseGuards, applyDecorators } from '@nestjs/common';

import { RoleGuard } from '../guards/role.guard';

export const Role = (role: string) => {
  return applyDecorators(SetMetadata('role', role), UseGuards(RoleGuard));
};
