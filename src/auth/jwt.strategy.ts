import { Injectable } from '@nestjs/common';
import { PassportStrategy } from '@nestjs/passport';
import { ExtractJwt, Strategy } from 'passport-jwt';
import { jwtConstants } from './constants';
import { ConfigService } from '@nestjs/config';
@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy){
constructor(cfg: ConfigService) {
  super({
  jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
  ignoreExpiration: false,
  secretOrKey: cfg.get<string>('JWT_SECRET') ?? 'THISISASECRETKEY',
});

  console.log('JWT Secret used:', cfg.get<string>('JWT_SECRET'));
}

    //A strategy is Passport’s way of saying “how do I validate credentials?”.
    // LocalStrategy → checks email/password (used at login).
    // JwtStrategy → checks a JWT token (used at every protected request after login).
    async validate(payload: any){
        return {userId: payload.sub, email: payload.email, role: payload.role};

    }
    }
    