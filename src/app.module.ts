import {
  MiddlewareConsumer,
  Module,
  NestModule,
  RequestMethod,
} from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { UsersModule } from './users/users.module';
import { AuthService } from './auth/auth.service';
import { AuthModule } from './auth/auth.module';
import { LoggerMiddleware } from 'middleware/logger.middleware';
import { ValideMiddleware } from 'middleware/valid.middleware';
import { CustomerModule } from './customer/customer.module';
import { MessageModule } from './message/message.module';
import { WebhookModule } from './webhook/webhook.module';
import { SocketModule } from './socket/socket.module';
import { FilterMiddleware } from 'middleware/filter.middleware';
import { MessageTemplateModule } from './message-template/message-template.module';
import { CustomTemplateModule } from './custom-template/custom-template.module';

@Module({
  imports: [
    UsersModule,
    AuthModule,
    CustomerModule,
    MessageModule,
    WebhookModule,
    SocketModule,
    MessageTemplateModule,
    CustomTemplateModule,
  ],
  controllers: [AppController],
  providers: [AppService, AuthService],
})
export class AppModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer.apply(LoggerMiddleware).forRoutes('*');
    consumer.apply(ValideMiddleware).exclude('/auth/(.*)').forRoutes('*');
    consumer.apply(FilterMiddleware).forRoutes('*');
  }
}
