import { Inject, Injectable } from '@nestjs/common';
import { REQUEST } from '@nestjs/core';
import { db } from 'db/drizzle';
import { template } from 'db/drizzle/schema';

@Injectable()
export class CustomTemplateService {
  constructor(@Inject(REQUEST) private request: Request) {}

  async create(newTemplate) {
    return await db.insert(template).values(newTemplate).returning();
  }
}
