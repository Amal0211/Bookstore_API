import { Controller } from '@nestjs/common';
import { BooksService } from './books.service';
import { Post,Get, Body,Param,Patch, Delete } from '@nestjs/common';
import { CreateBookDto } from './dto/create-book.dto';
import { UpdateBootDto } from './dto/update-book.dto';
@Controller('books')
export class BooksController {
    constructor(private readonly bookService: BooksService ){

    }

    @Post()
    create(@Body() dto: CreateBookDto)
    {
        return this.bookService.create(dto);
    }

    @Get()
    findall(){

        return this.bookService.findall();
    }

    @Get(':id')
    findone(@Param('id') id: string){

    }

    @Patch(':id')
    update(@Param('id') id:string , @Body() dto:UpdateBootDto){

    }
    
    @Delete(':id')
    remove(@Param('id') id:string){
        return this.bookService.remove(id);
    }

}
