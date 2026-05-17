import { Test, TestingModule } from '@nestjs/testing';
import { CustomTemplateService } from './custom-template.service';

describe('CustomTemplateService', () => {
  let service: CustomTemplateService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [CustomTemplateService],
    }).compile();

    service = module.get<CustomTemplateService>(CustomTemplateService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
