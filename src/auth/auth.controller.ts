import { Body, Controller, Post } from '@nestjs/common';
import { AuthService } from './auth.service';
import { InsertUser } from 'db/drizzle/schema';
import { AuthRegisterDto, LogInDto } from './auth.validation';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  //   @Get()
  //   findAll() {
  //     return this.authService.register();
  //   }

  @Post('signup') //POST /users
  signup(
    @Body()
    createuser: AuthRegisterDto,
  ) {
    return this.authService.register(createuser);
  }

  @Post('signin')
  signin(@Body() data: LogInDto) {
    return this.authService.login(data);
  }
}
