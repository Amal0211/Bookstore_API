import { Controller, Post, UseGuards } from '@nestjs/common';
import { AuthService } from './auth.service';
import { AuthGuard } from '@nestjs/passport';
import { Request } from '@nestjs/common';
import { ApiBody } from '@nestjs/swagger';
import { LoginDto } from 'src/books/dto/login.dto';
@Controller('auth')
export class AuthController {
    constructor(private authService: AuthService){}


    //THIS IS THE MANUAL WAY--- Good for small apps, but high coupling and can't use Oauth or google, etc
    
    // @Post('login')
    // async login(@Body() body: {email:string, password:string}){
    //     return this.authService.signin(body.email, body.password);
    // }

    @UseGuards(AuthGuard('local')) //will call LocalStrategy.validate() -> AuthService.validateUser() (if OK: req.user set) 
    @ApiBody({type:LoginDto})
    @Post('login')
    async login(@Request() req){
        // req.user was set by LocalStrategy.validate()
        
        return this.authService.login(req.user); //issues JWT
    }

}
