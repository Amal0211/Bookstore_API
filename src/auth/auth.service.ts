import { Injectable, UnauthorizedException } from '@nestjs/common';
import { UsersService } from 'src/users/users.service';
import * as bcrypt from 'bcrypt';
import { JwtService } from '@nestjs/jwt';
@Injectable()
export class AuthService {
    constructor(private userService:UsersService, private jwtService: JwtService){}

    async validateUser(email:string, pass:string){
        const user = await this.userService.findByEmail(email);
        if(!user) return null;

        const check= await bcrypt.compare(pass, user.password);
        if(!check) return null;

        const {password, ...rest} = user;
        return rest;
    }
    
    //we will have a login fn to issue jwt token
async login(user: any) {

  const payload = { 
    sub: user._doc._id.toString(), 
    email: user._doc.email, 
    role: user._doc.role 
  };

  console.log('Signing payload:', payload);
  return { access_token: this.jwtService.sign(payload) };
}


    //THIS FUNCTION IS USED IN MANUAL WAY. 


    // async signin(email: string, password:string){
    //     const user= this.validateUser(email,password);
    //     if(!user) return new UnauthorizedException("Invalid credentials");
    //     return this.login(user);
    // }
}
