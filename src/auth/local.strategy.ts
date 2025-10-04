import { Strategy } from 'passport-local';
import { PassportStrategy } from '@nestjs/passport';
import { Injectable, UnauthorizedException } from '@nestjs/common';
import { AuthService } from './auth.service';
import { IsEmail } from 'class-validator';

@Injectable()
export class LocalStrategy extends PassportStrategy(Strategy) {
  constructor(private authService: AuthService) {
    super({ usernameField: 'email' }); // use email instead of username
  }
    async validate(email: string, password: string){
        const user = await this.authService.validateUser(email,password);
        if(!user) throw new UnauthorizedException("invalid credentials");
        return user;
    }
}