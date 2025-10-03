import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateBookDto } from './dto/create-book.dto';
import { InjectModel } from '@nestjs/mongoose';
import { Book } from 'src/schemas/book.schema';
import { Model } from 'mongoose';
import { UpdateBootDto } from './dto/update-book.dto';

@Injectable()
export class BooksService {

    constructor(@InjectModel(Book.name) private bookm: Model<Book> ){}// "Please give me the Mongoose model for the Book schema."
    async create(dto: CreateBookDto){
        const created = new this.bookm(dto);
        return created.save();
    }


    async findall(){
        return this.bookm.find().exec();
    }

    async findone(id: string){
        const book = await this.bookm.findById(id).exec();
        if(!book) throw new NotFoundException('Book NOT FOUND');

    }

    async update(id:string, dto:UpdateBootDto){
        const updated= await this.bookm.findByIdAndUpdate(id, dto, {new: true}).exec();
    }

    async remove(id: string){
        const res = await this.bookm.findByIdAndDelete(id).exec();
        if(!res) throw new NotFoundException("Book not found");
        return {deleted: true};
    }




}
