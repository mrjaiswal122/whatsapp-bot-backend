import {
  Controller,
  Get,
  Post,
  Body,
  Param,
  Put,
  Delete,
  Patch,
  Req,
} from '@nestjs/common';
import { InsertUser, usersTable } from 'db/drizzle/schema';
import { UsersService } from './users.service';
import { Request } from 'express';

import { UserDto } from './users.validation';

@Controller('user')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @Get('profile')
  getProfile() {
    // console.log(req['user']);
    return this.usersService.getProfile();
  }

  // @Get(':id')
  // findOne(@Param('id') id: number) {
  //   return this.usersService.findOne(id);
  // }

  // @Post() //POST /users
  // create(
  //   @Body()
  //   createuser: InsertUser,
  // ) {
  //   return this.usersService.create(createuser);
  // }

  @Put('profile')
  // update(@Body() updateUser: InsertUser) {
  update(@Body() updateUser: UserDto) {
    return this.usersService.update(updateUser);
  }

  // @Patch(':id')
  // updateuser(@Param('id') id: number, @Body() updateUser: InsertUser) {
  //   return this.usersService.update(id, updateUser);
  // }

  // @Delete(':id')
  // remove(@Param('id') id: number) {
  //   console.log(id, 'id');
  //   return this.usersService.remove(id);
  // }
}
