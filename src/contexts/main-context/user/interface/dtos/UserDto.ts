import { User } from '@prisma/client';

export class UserDto {
  id: string;
  name: string;
  email: string;
  profileImageUrl?: string;
  createdAt: Date;
  updatedAt: Date;

  static from(entity: User): UserDto {
    const dto = new UserDto();
    dto.id = entity.id;
    dto.name = entity.name;
    dto.email = entity.email;
    dto.profileImageUrl = entity.profileImageUrl;
    dto.createdAt = entity.createdAt;
    dto.updatedAt = entity.updatedAt;
    return dto;
  }

  static fromMany(entities: User[]): UserDto[] {
    return entities.map((entity) => this.from(entity));
  }
}
