import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Post,
  Put,
  Query,
  Req,
} from '@nestjs/common';
import { CustomerService } from './customer.service';
import { CustomerDto } from './customer.validation';
import { Query as ExpressQuery } from 'express-serve-static-core';

@Controller('customer')
export class CustomerController {
  constructor(private readonly customerService: CustomerService) {}

  @Get()
  // getAllCustomer(
  //   @Query('page') page: number = 1,
  //   @Query('limit') limit: number = 10,
  // ) {
  //   return this.customerService.getAllCustomer(page, limit);
  // }
  getAllCustomer(@Req() req: Request) {
    // const { page, limit } = req['pagination']; // Access pagination parameters
    return this.customerService.getAllCustomer();
  }

  // @Get()
  // getCustomer() {
  //   return this.customerService.getCustomer();
  // }

  @Post()
  create(@Body() createCustomer: CustomerDto) {
    console.log('controller', createCustomer);
    return this.customerService.create(createCustomer);
  }

  @Put(':id')
  // update(@Body() updateUser: InsertUser) {
  update(@Param('id') id: number, @Body() updateCustomer: CustomerDto) {
    console.log('Contriller', updateCustomer, id);
    return this.customerService.update(id, updateCustomer);
  }

  @Delete(':id')
  remove(@Param('id') id: number) {
    return this.customerService.remove(id);
  }
}
