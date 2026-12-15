import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ConfigModule } from '@nestjs/config';
import { appConfig } from '@config/app.config';
import { validate } from '@config/env.validation';
import { DiscoveryModule } from '@nestjs/core';
import { config } from '@config/datasource.config';
import { SentryModule } from '@sentry/nestjs/setup';
import { QueueModule } from '@/apps/queue-worker/queue/queue.module';
import { JobsModule } from '@/common/jobs/jobs.module';
import { QueueWorkerService } from './queue-worker.service';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true, validate, load: [appConfig] }),
    TypeOrmModule.forRoot(config),
    SentryModule.forRoot(),
    QueueModule,
    JobsModule,
    DiscoveryModule,
  ],
  providers: [QueueWorkerService],
  exports: [QueueWorkerService],
})
export class QueueWorkerModule {}
