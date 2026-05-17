import {
  Inject,
  Injectable,
  InternalServerErrorException,
  NotFoundException,
} from '@nestjs/common';
import { db } from 'db/drizzle';
import { usersTable, SelectUser, InsertUser } from 'db/drizzle/schema';
// import * as bcrypt from 'bcrypt';
import { eq, sql } from 'drizzle-orm';
import { REQUEST } from '@nestjs/core';

import { UserDto } from './users.validation';

@Injectable()
export class UsersService {
  constructor(@Inject(REQUEST) private request: Request) {}

  async getProfile(): Promise<Omit<InsertUser, 'password'>> {
    // let a = (await db.query.usersTable.findMany()) as unknown as InsertUser[];
    // let a = await db.select().from(usersTable);
    // console.log(this.request['user'], 'user');
    const user = this.request['user'];
    const users = await db
      .select({
        id: usersTable.id,
        name: usersTable.name,
        companyName: usersTable.companyName,
        email: usersTable.email,
      })
      .from(usersTable)
      .where(eq(usersTable.id, user.id));
    return users[0];
  }

  // async findOne(id: number) {
  //   return await db.select().from(usersTable).where(eq(usersTable.id, id));
  // }

  // async findByEmail(email: string): Promise<SelectUser | undefined> {
  //   const users = await db
  //     .select()
  //     .from(usersTable)
  //     .where(eq(usersTable.email, email));
  //   return users[0];
  // }

  // async create(createuser: InsertUser): Promise<InsertUser[]> {
  //   return await db.insert(usersTable).values(createuser).returning();
  // }

  async update(updateUser: UserDto): Promise<Omit<InsertUser, 'password'>> {
    const userId = this.request['user'].id;

    let updatedObject = {
      name: updateUser.name,
      companyName: updateUser.companyName,
    };

    let result = await db
      .update(usersTable)
      .set(updatedObject)
      .where(eq(usersTable.id, userId))
      .returning({
        id: usersTable.id,
        name: usersTable.name,
        companyName: usersTable.companyName,
        email: usersTable.email,
      });

    return result[0];
  }

  async remove(id: number): Promise<void> {
    console.log(id, 'id');
    await db.delete(usersTable).where(eq(usersTable.id, id));
  }
}
