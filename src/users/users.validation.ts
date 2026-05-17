import { IsEmail, IsNotEmpty, IsNumber, IsNumberString } from 'class-validator';

export class UserDto {
  @IsNotEmpty()
  name: string;

  @IsNotEmpty()
  companyName: string;
}
