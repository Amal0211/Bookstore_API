import { Controller } from '@nestjs/common';
import { UsersService } from './users.service';
import { CreateUserDto } from './dto/create-user.dto';
import { Post,Body } from '@nestjs/common';
@Controller('users')
export class UsersController {
    constructor(private usersService: UsersService){}

    @Post('signup')
    async signup(@Body() dto: CreateUserDto){
        const {password, ...rest}= await this.usersService.create(dto) as any;
        return {...rest , id: (rest as any)._id};
        //Never return back the password.
    }

    
}
