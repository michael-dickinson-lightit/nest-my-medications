import { HttpModule } from '@nestjs/axios';
import { Module } from '@nestjs/common';
import { MailService } from './mail/mail.service';
import { RxNormService } from './rxnorm/rxnorm.service';

@Module({
  imports: [HttpModule],
  providers: [RxNormService, MailService],
  exports: [RxNormService, MailService],
})
export class ServicesModule {}
