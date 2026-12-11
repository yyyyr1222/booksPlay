import { Injectable, NotFoundException } from '@nestjs/common';
import { paginate } from '../common/pagination.util';
import { CreateBookDto, UpdateBookDto } from './schemas/book.schema';

type Book = CreateBookDto & { id: number };

@Injectable()
export class BooksService {
  private books: Book[] = Array.from({ length: 10 }, (_, i) => ({
    id: i + 1,
    title: `หนังสือเล่มที่ ${i + 1}`,
    author: 'ผู้แต่ง',
    category: 'programming',
    price: 200,
    year: 2567,
  }));
  private nextId = 11;

  findAll(category: Book['category'] | undefined, page: number, limit: number) {
    const items = category
      ? this.books.filter((b) => b.category === category)
      : this.books;
    return paginate(items, page, limit);
  }

  search(q: string) {
    const k = q.toLowerCase();
    return this.books.filter((b) => b.title.toLowerCase().includes(k));
  }

  findOne(id: number) {
    const book = this.books.find((b) => b.id === id);
    if (!book) throw new NotFoundException(`ไม่พบหนังสือรหัส ${id}`);
    return book;
  }

  create(input: CreateBookDto) {
    const book = { ...input, id: this.nextId++ };
    this.books.push(book);
    return book;
  }

  update(id: number, changes: UpdateBookDto) {
    return Object.assign(this.findOne(id), changes);
  }

  remove(id: number) {
    this.books.splice(this.books.indexOf(this.findOne(id)), 1);
  }
}
