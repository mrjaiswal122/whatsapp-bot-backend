import {
  ArgumentMetadata,
  BadRequestException,
  HttpStatus,
  Injectable,
  PipeTransform,
} from '@nestjs/common';
import { validate } from 'class-validator';
import { plainToInstance } from 'class-transformer';

@Injectable()
export class CustomValidationPipe implements PipeTransform {
  async transform(value: any, { metatype }: ArgumentMetadata) {
    if (!metatype || !this.toValidate(metatype)) {
      return value;
    }
    const object = plainToInstance(metatype, value);
    const errors = await validate(object);
    if (errors.length > 0) {
      throw new BadRequestException(this.formatErrors(errors));
    }
    return value;
  }

  private toValidate(metatype: Function): boolean {
    const types: Function[] = [String, Boolean, Number, Array, Object];
    return !types.includes(metatype);
  }

  private formatErrors(errors: any[]) {
    let errors_formated = {
      status: HttpStatus.BAD_REQUEST,
      error: 'Bad Request',
      message: {},
    };
    errors.map((err) => {
      errors_formated['message'][err.property] = Object.values(
        err.constraints,
      )[0];
    });

    return errors_formated;
    // return errors.map((err) => {
    //   return {
    //     key: err.property,
    //     error: Object.values(err.constraints)[0],
    //   };
    // });
  }
}
