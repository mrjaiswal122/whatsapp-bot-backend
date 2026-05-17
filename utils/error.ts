import { HttpException, HttpStatus } from '@nestjs/common';

export function throwCustomBadRequest(key: string, errorMessage: string): void {
  throw new HttpException(
    {
      status: HttpStatus.BAD_REQUEST,
      error: 'Bad Request',
      message: {
        [key]: errorMessage,
      },
    },
    HttpStatus.BAD_REQUEST,
  );
}
