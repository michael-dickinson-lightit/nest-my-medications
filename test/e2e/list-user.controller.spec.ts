import { Test, TestingModule } from '@nestjs/testing';
import { ListUserController } from '@api/modules/users/controllers/list-user.controller';
import { User } from '@common/domains/users/domain/user.entity';
import { UserResponseDto } from '@common/domains/users/dto/response/user-response.dto';
import { AuthenticatedRequest } from '@api/types/authenticated-request.type';

describe('ListUserController', () => {
  let controller: ListUserController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [ListUserController],
    }).compile();

    controller = module.get<ListUserController>(ListUserController);
  });

  it('should return only the authenticated user', () => {
    const user = Object.assign(new User(), {
      id: 1,
      name: 'user1',
      email: 'user1@example.com',
      password: 'hashed',
    });

    const result = controller.handle({ user } as AuthenticatedRequest);

    expect(result).toHaveLength(1);
    expect(result[0]).toBeInstanceOf(UserResponseDto);
    expect(result[0].id).toBe(1);
  });
});
