import { Body, Controller, Post } from '@nestjs/common';
import { CustomTemplateService } from './custom-template.service';

@Controller('custom-template')
export class CustomTemplateController {
  constructor(private readonly customTemplateService: CustomTemplateService) {}
  @Post()
  create(@Body() newTemplate) {
    return this.customTemplateService.create(newTemplate);
  }
}
