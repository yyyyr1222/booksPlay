import {
  Body, Controller, Delete, Get, HttpCode, Param, ParseIntPipe, Patch, Post, Query,
} from '@nestjs/common';
import { ZodValidationPipe } from '../common/pipes/zod-validation.pipe';
import { BooksService } from './books.service';
import {
  CreateBookSchema,
  UpdateBookSchema,
  QueryBooksSchema,
  SearchBooksSchema,
  type CreateBookDto,
  type UpdateBookDto,
  type QueryBooksDto,
  type SearchBooksDto,
} from './schemas/book.schema';

@Controller({ path: 'books', version: '1' })
export class BooksController {
  constructor(private readonly service: BooksService) {}

  @Get()
  findAll(@Query(new ZodValidationPipe(QueryBooksSchema)) query: QueryBooksDto) {
    return this.service.findAll(query.category, query.page, query.limit);
  }

  @Get('search')
  search(@Query(new ZodValidationPipe(SearchBooksSchema)) query: SearchBooksDto) {
    return { data: this.service.search(query.q) };
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.service.findOne(id);
  }

  @Post()
  create(@Body(new ZodValidationPipe(CreateBookSchema)) dto: CreateBookDto) {
    return this.service.create(dto);
  }

  @Patch(':id')
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body(new ZodValidationPipe(UpdateBookSchema)) dto: UpdateBookDto,
  ) {
    return this.service.update(id, dto);
  }

  @Delete(':id')
  @HttpCode(204)
  remove(@Param('id', ParseIntPipe) id: number): void {
    this.service.remove(id);
  }
}
