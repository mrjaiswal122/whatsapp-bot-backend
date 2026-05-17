import { HttpException, HttpStatus, Inject, Injectable } from '@nestjs/common';
import { CustomerDto } from './customer.validation';
import { db } from 'db/drizzle';
import { customersTable } from 'db/drizzle/schema';
import { REQUEST } from '@nestjs/core';
import { and, asc, desc, eq, or, sql } from 'drizzle-orm';
import { throwCustomBadRequest } from 'utils/error';
// import { Query } from 'pg';
import { Query } from 'express-serve-static-core';
import { count } from 'console';
import { PgTableWithColumns } from 'drizzle-orm/pg-core';

// const getOrderByFormat = (
//   table: PgTableWithColumns<any>,
//   order =  {
//     field: 'id',
//     order: 'asc'
//   },
// ) => {
//   return (table, { desc }) => desc(table['id']);
// };

interface OrderByParams {
  field: string;
  order: 'asc' | 'desc';
}

const getOrderByFormat = <T extends PgTableWithColumns<any>>(
  table: T,
  { field = 'id', order = 'asc' }: OrderByParams,
) => {
  // Ensure the field exists in the table
  if (!(field in table)) {
    throw new Error(`Field "${field}" does not exist in the provided table`);
  }

  // Return the appropriate order (asc/desc) based on the 'order' parameter
  return order === 'asc' ? asc(table[field]) : desc(table[field]);
};

@Injectable()
export class CustomerService {
  constructor(@Inject(REQUEST) private request: Request) {}

  async getAllCustomer() {
    // const offset = (page - 1) * limit;

    const userId = this.request['user'].id;
    const pagination = this.request['pagination'];
    const order = this.request['orderBy'];

    const sorting: OrderByParams = {
      field: order.sortingField,
      order: order.sortingOrder,
    };
    const orderBy = getOrderByFormat(customersTable, sorting);

    console.log(orderBy, 'orderBy');
    console.log(pagination, 'pagination');
    const [data, total] = await Promise.all([
      // Query to fetch paginated data
      db.query.customersTable.findMany({
        where: eq(customersTable.userId, userId),
        ...pagination,
        // orderBy: orderBy,.
        // orderBy: (customersTable, { desc }) => desc(customersTable['id']),
        orderBy: orderBy,
      }),
      // Query to count the total number of records
      // db.query.customersTable.count({
      //   where: eq(customersTable.userId, userId),
      // }),
      // db.select({ count: count() }).from(customersTable),
      db
        .select({ count: sql<number>`COUNT(*)`.mapWith(Number) })
        .from(customersTable)
        .where(eq(customersTable.userId, userId)),
    ]);

    const totalCount = total[0].count;
    // const start = pagination.offset + 1;
    // const end = Math.min(pagination.offset + pagination.limit, totalCount);
    const totalPages = Math.ceil(totalCount / pagination.limit);

    console.log(pagination.offset + pagination.limit, 'all customer');
    return {
      data: data,
      metaData: {
        length: data.length,
        total: totalCount,
        // start: start,
        // end: end,
        totalPages: totalPages,
        ...pagination,
      },
    };
  }

  // async getCustomer() {
  //   const userId = this.request['user'].id;
  //   const data = await db.query.customersTable.findMany({
  //     where: eq(customersTable.userId, userId),
  //   });
  //   console.log(data, 'all customer');
  //   return data;
  // }

  async create(createcustomer: CustomerDto) {
    console.log('service', createcustomer);
    const userId = this.request['user'].id;
    // console.log(user);
    const existingCustomer = await db.query.customersTable.findFirst({
      where: or(
        eq(customersTable.email, createcustomer.email),
        eq(customersTable.mobileNumber, createcustomer.mobileNumber),
      ),
    });

    if (existingCustomer) {
      if (existingCustomer.email === createcustomer.email) {
        throwCustomBadRequest('email', 'Email already exists');
      }
      if (existingCustomer.mobileNumber === createcustomer.mobileNumber) {
        throwCustomBadRequest('mobileNumber', 'Mobile number already exists');
      }
    }
    const data = {
      ...createcustomer,
      userId: userId,
    };

    return await db.insert(customersTable).values(data).returning();
  }

  async update(id: number, updateCustomer: CustomerDto) {
    const userId = this.request['user'].id;

    let check = await db.query.customersTable.findFirst({
      where: and(eq(customersTable.userId, userId), eq(customersTable.id, id)),
    });
    if (!check) {
      throwCustomBadRequest('non_field_error', 'Customer not found');
    }
    console.log('service', updateCustomer, id);
    let updatedObject = {
      name: updateCustomer.name,
      companyName: updateCustomer.companyName,
      mobileNumber: updateCustomer.mobileNumber,
      email: updateCustomer.email,
      countryCode: updateCustomer.countryCode,
      tags: updateCustomer.tags,
    };

    let result = await db
      .update(customersTable)
      .set(updatedObject)
      .where(eq(customersTable.id, id))
      .returning({
        id: customersTable.id,
        name: customersTable.name,
        companyName: customersTable.companyName,
        email: customersTable.email,
        mobileNumber: customersTable.mobileNumber,
        countryCode: customersTable.countryCode,
        tags: customersTable.tags,
      });
    return result[0];
  }

  async remove(id: number): Promise<void> {
    console.log(id, 'id');
    let check = await db.query.customersTable.findFirst({
      where: eq(customersTable.id, id),
    });
    if (!check) {
      throwCustomBadRequest('custmerId_error', 'Customer not exists');
    }
    await db.delete(customersTable).where(eq(customersTable.id, id));
  }
}
