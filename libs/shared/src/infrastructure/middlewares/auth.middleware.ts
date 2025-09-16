import { IUser, type IUserContext, USER_CONTEXT } from '@cerberus/shared/domain';
import { Inject, NestMiddleware, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { NextFunction, Request, Response } from 'express';

export class AuthMiddleware implements NestMiddleware {
  constructor(
    @Inject(USER_CONTEXT) private readonly userContext: IUserContext,
    private jwtService: JwtService,
  ) {}

  async use(req: Request, _res: Response, next: NextFunction) {
    const authorization = req.headers.authorization;
    if (!authorization) {
      throw new UnauthorizedException('Authorization header is missing');
    }
    if (!authorization.startsWith('Bearer ')) {
      throw new UnauthorizedException('Authorization header is malformed');
    }

    const token = authorization.substring(7, authorization.length).trim();
    const payload = await this.jwtService.verifyAsync<IUser>(token, {
      secret: 'this-should-be-in-env',
    });

    this.userContext.execute(payload, () => {
      next();
    });
  }
}
