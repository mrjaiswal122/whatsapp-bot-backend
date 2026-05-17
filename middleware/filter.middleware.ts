import { Injectable, NestMiddleware } from '@nestjs/common';
import { asc, desc } from 'drizzle-orm';
import { Request, Response, NextFunction } from 'express';

@Injectable()
export class FilterMiddleware implements NestMiddleware {
  use(req: Request, res: Response, next: NextFunction) {
    // Parse 'page' and 'limit' from query parameters, set default values if not provided
    const page = parseInt(req.query.page as string, 10) || 1;
    const limit = parseInt(req.query.limit as string, 10) || 10;
    // console.log(JSON.stringify(req.query), 'query');

    const offset = (page - 1) * limit;

    let sortingField = 'id'; // Default sorting field
    let sortingOrder = 'asc'; // Default sorting order

    // Check if sorting parameters exist
    if (req.query.sorting) {
      const sorting = JSON.parse(req.query.sorting as string);

      if (sorting.field && sorting.order) {
        sortingField = sorting.field;
        sortingOrder = sorting.order;
      }
    }

    // const sorting = JSON.parse(req.query.sorting as string);

    // console.log(typeof sorting, sorting.field, 'sorting');
    // const sortingField = sorting.field;
    // const sortingOrder = sorting.order;
    // console.log(sortingField, 'field');
    // console.log(sortingOrder, 'order');

    // const orderBy = {
    //   field: sortingField,
    //   order: sortingOrder,
    // };
    //   sortingOrder === 'asc'
    //     ? `${'asc'}(${sortingField})`
    //     : `${'desc'}(${sortingField})`;

    // console.log(orderBy, 'orderBy');
    // Validate page and limit to ensure they are positive integers
    req['pagination'] = { offset, limit };
    req['orderBy'] = { sortingField, sortingOrder };

    next();
  }
}

// import { Injectable, NestMiddleware } from '@nestjs/common';
// import { asc, desc } from 'drizzle-orm';
// import { Request, Response, NextFunction } from 'express';

// @Injectable()
// export class FilterMiddleware implements NestMiddleware {
//   use(req: Request, res: Response, next: NextFunction) {
//     // Parse 'page' and 'limit' from query parameters, set default values if not provided
//     const page = parseInt(req.query.page as string, 10) || 1;
//     const limit = parseInt(req.query.limit as string, 10) || 10;

//     const offset = (page - 1) * limit;

//     // Parse sorting parameters from query string
//     let sortingField = 'createdAt'; // Default sorting field
//     let sortingOrder = 'desc'; // Default sorting order

//     if (req.query.sorting) {
//       const sorting = JSON.parse(req.query.sorting as string);

//       if (sorting.field) {
//         sortingField = sorting.field;
//       }

//       if (sorting.order) {
//         sortingOrder = sorting.order;
//       }
//     }

//     // Validate sortingField and sortingOrder, then create the orderBy function for Drizzle ORM
//     const orderBy = sortingOrder === 'asc' ? asc : desc;

//     // Attach pagination and orderBy to the request object
//     req['pagination'] = { offset, limit };
//     req['orderBy'] = { field: sortingField, order: sortingOrder };

//     next();
//   }
// }
