import { Test, TestingModule } from '@nestjs/testing';
import { CustomTemplateController } from './custom-template.controller';

describe('CustomTemplateController', () => {
  let controller: CustomTemplateController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [CustomTemplateController],
    }).compile();

    controller = module.get<CustomTemplateController>(CustomTemplateController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
