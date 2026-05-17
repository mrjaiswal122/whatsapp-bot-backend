import { Module } from '@nestjs/common';
import { CustomTemplateController } from './custom-template.controller';
import { CustomTemplateService } from './custom-template.service';

@Module({
  controllers: [CustomTemplateController],
  providers: [CustomTemplateService]
})
export class CustomTemplateModule {}
