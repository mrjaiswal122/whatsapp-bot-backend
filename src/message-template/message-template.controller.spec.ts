import { Test, TestingModule } from '@nestjs/testing';
import { MessageTemplateController } from './message-template.controller';

describe('MessageTemplateController', () => {
  let controller: MessageTemplateController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [MessageTemplateController],
    }).compile();

    controller = module.get<MessageTemplateController>(MessageTemplateController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
