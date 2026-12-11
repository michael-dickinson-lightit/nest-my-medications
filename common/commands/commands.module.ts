import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { appConfig } from '@config/app.config';
import { config } from '@config/datasource.config';
import { validate } from '@config/env.validation';
import { UsersModule } from '@common/domains/users/users.module';
import { MedicationsModule } from '@common/domains/medications/medications.module';
import { TestCommand } from './test.command';
import { SeedMedicationsCommand } from './seed-medications.command';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true, validate, load: [appConfig] }),
    TypeOrmModule.forRoot(config),
    UsersModule,
    MedicationsModule,
  ],
  providers: [TestCommand, SeedMedicationsCommand],
  exports: [TestCommand],
})
export class CommandsModule {}
