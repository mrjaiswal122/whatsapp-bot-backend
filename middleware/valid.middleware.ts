import {
  Injectable,
  NestMiddleware,
  UnauthorizedException,
} from '@nestjs/common';
import { Request, Response, NextFunction } from 'express';
import { db } from 'db/drizzle';
import { tokensTable, usersTable } from 'db/drizzle/schema';
import { eq } from 'drizzle-orm';

@Injectable()
export class ValideMiddleware implements NestMiddleware {
  async use(req: Request, res: Response, next: NextFunction) {
    console.log('req header', req.headers['authorization']);
    const authHeader = req.headers['authorization'];

    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      throw new UnauthorizedException('Unauthorized access');
    }
    const token = authHeader.substring(7); // Remove 'Bearer ' prefix
    console.log(token, 'token');

    //     const userToken = await db.query.tokensTable.findFirst({
    //       where: eq(tokensTable.token, token),
    //     });
    //   console.log(userToken);
    try {
      const userToken = await db.query.tokensTable.findFirst({
        where: eq(tokensTable.token, token),
        with: {
          author: true,
        },
      });

      if (!userToken) {
        console.log('Token not found or invalid');

        // You might want to throw an error or return an unauthorized response here
      } else {
        console.log('User token:', userToken);
        // Perform any additional checks or operations with the userToken if needed
        //   if (token == userToken['token']) {
        //     console.log(userToken['userId']);
        //   }
        // console.log(userToken['userId']);

        // const userDetail = await db.query.usersTable.findFirst({
        //   where: eq(usersTable.id, userToken.userId),
        // });

        // if (!userDetail) {
        //   console.log('User not found');
        //   res.status(404).json({ message: 'User not found' });
        //   return;
        // }

        console.log('User detail:', userToken.author);
        // Attach user details to the request object if needed
        req['user'] = userToken.author;
      }
    } catch (error) {
      console.error('Database query error:', error);
      // Handle the error, possibly returning an error response
    }

    if (req.body) {
      // console.log('Request body:', req.body);
    }
    next();
  }
}
