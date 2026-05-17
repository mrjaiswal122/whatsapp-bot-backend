import {
  IsArray,
  IsInt,
  IsNotEmpty,
  IsString,
  ValidateIf,
} from 'class-validator';

export class MessageDto {
  @IsArray()
  @IsInt({ each: true })
  customerId: number[];

  // @IsNotEmpty()
  // message: string;

  @ValidateIf((o) => !o.templetId)
  @IsString()
  message?: string;

  @ValidateIf((o) => !o.message)
  @IsInt()
  templetId?: number;

  @ValidateIf((o) => !o.message)
  @IsArray()
  parameter: string[];
}
