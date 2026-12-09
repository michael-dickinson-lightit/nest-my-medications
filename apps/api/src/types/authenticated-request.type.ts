import { Request } from 'express';
import { User } from '@common/domains/users/domain/user.entity';

export type AuthenticatedRequest = Request & { user: User };
