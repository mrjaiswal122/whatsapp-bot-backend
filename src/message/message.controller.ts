import { Body, Controller, Get, Param, Post } from '@nestjs/common';
import { MessageService } from './message.service';
import { MessageDto } from './message.validation';

@Controller('message')
export class MessageController {
  constructor(private readonly messageService: MessageService) {}

  @Post()
  sendMessage(@Body() message: MessageDto) {
    console.log('controller', message);
    return this.messageService.sendmessage(message);
  }

  @Get()
  getAllCustomer() {
    return this.messageService.getAllCustomer();
  }

  @Get(':id')
  getAllMessage(@Param('id') id: number) {
    return this.messageService.getAllMessage(id);
  }
}
