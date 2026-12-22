import { Expose, plainToInstance } from 'class-transformer';
import { User } from '@common/domains/users/domain/user.entity';
import { Role } from '@common/domains/users/domain/role.enum';

export class UserResponseDto {
  constructor(user: User) {
    return plainToInstance(UserResponseDto, user);
  }

  @Expose()
  id: number;

  @Expose()
  name: string;

  @Expose()
  email: string;

  @Expose()
  role: Role;

  @Expose()
  created_at: Date;

  @Expose()
  updated_at: Date;
}
