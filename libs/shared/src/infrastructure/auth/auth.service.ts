import { IAuthService, type IUser } from '@cerberus/shared/domain';
import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';

@Injectable()
export class AuthService implements IAuthService {
  constructor(private readonly jwtService: JwtService) {}

  async validateToken(token?: string): Promise<IUser> {
    if (!token) {
      throw new UnauthorizedException('Authorization token is required');
    }

    const isBearer = token.startsWith('Bearer ');
    if (!isBearer) {
      throw new UnauthorizedException('Authorization token is malformed');
    }

    const jwt = token.substring(7, token.length).trim();
    const payload = await this.jwtService.verifyAsync<IUser>(jwt, {
      secret: 'this-should-be-in-env',
    });

    return payload;
  }

  async generateToken(user: IUser): Promise<string> {
    return await this.jwtService.signAsync(user, {
      subject: user.id,
      issuer: 'cerberus',
      secret: 'this-should-be-in-env',
      expiresIn: '1h',
    });
  }
}
