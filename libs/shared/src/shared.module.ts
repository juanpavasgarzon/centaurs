import { DynamicModule, MiddlewareConsumer, NestModule } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { APP_FILTER, APP_GUARD, APP_INTERCEPTOR, APP_PIPE } from '@nestjs/core';
import { ThrottlerGuard } from '@nestjs/throttler';
import { AUTH_SERVICE, CORRELATION_CONTEXT, USER_CONTEXT } from './domain';
import {
  AuthGuard,
  AuthService,
  ConfigWrapper,
  CorrelationContext,
  CorrelationMiddleware,
  HttpExceptionFilter,
  HttpResponseInterceptor,
  LoggingMiddleware,
  ThrottlerWrapper,
  UserContext,
  ValidationPipe,
} from './infrastructure';
import { JwtWrapper } from './infrastructure/wrappers/jwt.wrapper';

export class SharedModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer.apply(CorrelationMiddleware, LoggingMiddleware).forRoutes('/');
  }

  static forRoot(): DynamicModule {
    return {
      module: SharedModule,
      imports: [ConfigWrapper.forRoot(), ThrottlerWrapper.forRoot(), JwtWrapper.forRoot()],
      providers: [
        { provide: CORRELATION_CONTEXT, useClass: CorrelationContext },
        { provide: USER_CONTEXT, useClass: UserContext },
        { provide: AUTH_SERVICE, useClass: AuthService },
        { provide: APP_INTERCEPTOR, useClass: HttpResponseInterceptor },
        { provide: APP_FILTER, useClass: HttpExceptionFilter },
        { provide: APP_PIPE, useClass: ValidationPipe },
        { provide: APP_GUARD, useClass: ThrottlerGuard },
        { provide: APP_GUARD, useClass: AuthGuard },
        { provide: ConfigService, useClass: ConfigService },
      ],
      exports: [CORRELATION_CONTEXT, USER_CONTEXT, AUTH_SERVICE],
      global: true,
    };
  }
}
