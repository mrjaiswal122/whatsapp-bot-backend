import { Injectable, NestMiddleware } from '@nestjs/common';
import { Request, Response, NextFunction } from 'express';

@Injectable()
export class LoggerMiddleware implements NestMiddleware {
  use(req: Request, res: Response, next: NextFunction) {
    console.log(`Request ${req.method} ${req.originalUrl}`);

    // console.log('req header', req.headers['authorization']);
    // const authHeader = req.headers['authorization'];
    // if (authHeader && authHeader.startsWith('Bearer ')) {
    //   const token = authHeader.substring(7); // Remove 'Bearer ' prefix
    //   console.log(token);
    // }
    if (req.body) {
      // console.log('Request body:', req.body);
    }
    next();
  }
}
