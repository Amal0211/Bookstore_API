import { ConflictException, Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { User } from 'src/schemas/user.schema';
import { Model } from 'mongoose';
import { CreateUserDto } from './dto/create-user.dto';
import * as bcrypt from 'bcrypt';
@Injectable()
export class UsersService {
    constructor(@InjectModel(User.name) private userModel: Model<User>){}

    //So we till use this function in sign up .
    async create(dto: CreateUserDto){
        const check = await this.userModel.findOne({email:dto.email}).exec();
        if(check) throw new ConflictException("Email already present. Use another");
        
        const hashed = await bcrypt.hash(dto.password,10);
        const created = new this.userModel({...dto, password:hashed});
        return created.save();
    }

    //WE WILL USE THIS FUNCTION IN LOGIN(VALIDATEUSER());
    async findByEmail(email: string){
        return this.userModel.findOne({email}).exec();
    }



}
