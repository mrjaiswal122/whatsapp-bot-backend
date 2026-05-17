import {
  IsArray,
  IsEmail,
  IsNotEmpty,
  IsNumber,
  IsNumberString,
  Matches,
} from 'class-validator';

export class CustomerDto {
  @IsNotEmpty()
  name: string;

  @IsEmail()
  email: string;

  @IsNotEmpty()
  companyName: string;

  @IsNotEmpty()
  @IsNumberString()
  @Matches(/^\d{10}$/, {
    message: 'mobileNumber must be a 10-digit number',
  })
  mobileNumber: string;

  countryCode: string;

  @IsArray()
  tags: string[];
}

// export class UpdateCustomerDto {
//   @IsNotEmpty()
//   name: string;

//   @IsEmail()
//   email: string;

//   @IsNotEmpty()
//   companyName: string;

//   @IsNotEmpty()
//   @IsNumberString()
//   @Matches(/^\d{10}$/, {
//     message: 'mobileNumber must be a 10-digit number',
//   })
//   mobileNumber: string;

//   @IsNotEmpty()
//   countryCode: string;

//   @IsArray()
//   tags: string[];
// }
