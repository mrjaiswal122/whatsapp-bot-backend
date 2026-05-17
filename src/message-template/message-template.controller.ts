import { Controller, Get, Query } from '@nestjs/common';
import { MessageTemplateService } from './message-template.service';

@Controller('message-template')
export class MessageTemplateController {
  constructor(
    private readonly messageTemplateService: MessageTemplateService,
  ) {}

  @Get()
  getAllTemplates(@Query() query: any) {
    return this.messageTemplateService.getAllTemplates(query);
  }

  @Get('custom')
  getCustomeTemplate(@Query() query: any) {
    return this.messageTemplateService.getCustomeTemplate(query);
  }

  @Get('custom-template')
  getCustomeTemplateFromDatabase() {
    return this.messageTemplateService.getCustomeTemplateFromDatabase();
  }
}
