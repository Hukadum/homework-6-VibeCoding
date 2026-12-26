import { Body, Controller, Get, Post } from '@nestjs/common';
import type { Book } from './book.entity';
import { BooksService } from './books.service';

@Controller('items')
export class BooksController {
  constructor(private readonly booksService: BooksService) {}

  @Get()
  findAll(): Book[] {
    return this.booksService.findAll();
  }

  @Post()
  create(@Body() body: { title?: unknown; author?: unknown }): Book {
    return this.booksService.create(body?.title, body?.author);
  }
}
