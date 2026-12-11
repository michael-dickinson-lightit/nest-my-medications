import { HttpStatus } from '@nestjs/common';
import { HttpException } from './http.exception';

export class ExternalServiceException extends HttpException {
  constructor(message?: string, data?: Record<string, any>) {
    super(HttpStatus.BAD_GATEWAY, 'external_service_error', message, data);
  }
}
