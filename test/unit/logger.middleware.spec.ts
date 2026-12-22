import { EventEmitter } from 'events';
import { Logger } from '@nestjs/common';
import { Request, Response } from 'express';
import { LoggerMiddleware } from '@api/middleware/logger.middleware';

describe('LoggerMiddleware', () => {
  afterEach(() => {
    jest.restoreAllMocks();
  });

  it('should log the path without the query string', () => {
    const logSpy = jest.spyOn(Logger.prototype, 'log').mockImplementation();
    const next = jest.fn();
    const req = {
      method: 'GET',
      originalUrl: '/api/drugs/search?name=ibuprofen',
    } as Request;
    const res = Object.assign(new EventEmitter(), { statusCode: 200 });

    new LoggerMiddleware().use(req, res as unknown as Response, next);
    res.emit('finish');

    expect(next).toHaveBeenCalled();
    expect(logSpy).toHaveBeenCalledWith(
      expect.stringMatching(/^GET \/api\/drugs\/search 200 \+\d+ms$/),
    );
  });
});
