import { BadRequestException, Injectable } from '@nestjs/common';
import { Book } from './book.entity';

@Injectable()
export class BooksService {
  private books: Book[] = [];
  private nextId = 1;

  findAll(): Book[] {
    return this.books;
  }

  create(title: unknown, author: unknown): Book {
    if (
      typeof title !== 'string' ||
      typeof author !== 'string' ||
      title.trim() === '' ||
      author.trim() === ''
    ) {
      throw new BadRequestException('title and author must be non-empty strings');
    }

    const normalizedTitle = title.trim();
    const normalizedAuthor = author.trim();

    const isDuplicate = this.books.some(
      (item) =>
        item.title.toLowerCase() === normalizedTitle.toLowerCase() &&
        item.author.toLowerCase() === normalizedAuthor.toLowerCase(),
    );

    if (isDuplicate) {
      throw new BadRequestException('Book with this title and author already exists');
    }

    const book: Book = {
      id: this.nextId++,
      title: normalizedTitle,
      author: normalizedAuthor,
    };

    this.books.push(book);
    return book;
  }
}
