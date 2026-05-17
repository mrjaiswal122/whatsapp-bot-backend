import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { db } from 'db/drizzle';
import { InsertUser, tokensTable, usersTable } from 'db/drizzle/schema';
import { eq } from 'drizzle-orm';
import { makeid } from 'utils/auth';
import { AuthRegisterDto, LogInDto } from './auth.validation';
import { throwCustomBadRequest } from 'utils/error';

@Injectable()
export class AuthService {
  async register(createuser: AuthRegisterDto) {
    // check confirmPassword == password
    console.log(createuser, 'createuser');
    
    if (createuser.confirmPassword !== createuser.password) {
      throw new HttpException(
        {
          status: HttpStatus.BAD_REQUEST,
          error: 'Bad Request',
          message: [
            {
              key: 'confirmPassword',
              error: 'Password and Confirm Password must be match',
            },
          ],
        },
        HttpStatus.BAD_REQUEST,
      );
    }

    let users = await db.insert(usersTable).values(createuser).returning();

    if (!users.length) {
      return throwCustomBadRequest('non_field_error', 'Fill all the Details');
    }
    var today = new Date();
    var priorDate = new Date(new Date().setDate(today.getDate() + 40));

    let token = {
      token: makeid(20),
      exp: priorDate,
      userId: users[0].id,
    };
    return await db.insert(tokensTable).values(token).returning();
    // create token
    // let token =
  }

  async login(logindata: LogInDto) {
    let users = await db
      .select()
      .from(usersTable)
      .where(eq(usersTable.email, logindata.email));

    if (!users.length) {
      return throwCustomBadRequest(
        'non_field_error',
        'Incorrect email or password.',
      );
    }

    let user = users[0];
    if (user.password !== logindata.password) {
      return;
    }
    var today = new Date();
    var priorDate = new Date(new Date().setDate(today.getDate() + 40));

    let token = {
      token: makeid(20),
      exp: priorDate,
      userId: users[0].id,
    };
    let data = await db.insert(tokensTable).values(token).returning();
    if (!data.length) {
      throwCustomBadRequest('user_not_found', 'Something went wrong');
    }
    return data[0];
  }
}
