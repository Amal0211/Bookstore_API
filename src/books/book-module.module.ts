import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { BooksController } from './books.controller';
import { BooksService } from './books.service';
import { Book, BookSchema } from 'src/schemas/book.schema';
@Module({
  controllers: [BooksController],
  imports: [MongooseModule.forFeature([{name:Book.name, schema: BookSchema}])],
  providers: [BooksService]
})
export class BookModuleModule {
    
    
}
