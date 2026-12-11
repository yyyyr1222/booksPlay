import { BooksService } from './books.service';
import { type CreateBookDto, type UpdateBookDto, type QueryBooksDto, type SearchBooksDto } from './schemas/book.schema';
export declare class BooksController {
    private readonly service;
    constructor(service: BooksService);
    findAll(query: QueryBooksDto): {
        data: ({
            title: string;
            author: string;
            category: "hardware" | "system" | "programming" | "database" | "network" | "security" | "ai";
            price: number;
            year: number;
        } & {
            id: number;
        })[];
        meta: {
            page: number;
            limit: number;
            total: number;
            totalPages: number;
        };
    };
    search(query: SearchBooksDto): {
        data: ({
            title: string;
            author: string;
            category: "hardware" | "system" | "programming" | "database" | "network" | "security" | "ai";
            price: number;
            year: number;
        } & {
            id: number;
        })[];
    };
    findOne(id: number): {
        title: string;
        author: string;
        category: "hardware" | "system" | "programming" | "database" | "network" | "security" | "ai";
        price: number;
        year: number;
    } & {
        id: number;
    };
    create(dto: CreateBookDto): {
        id: number;
        title: string;
        author: string;
        category: "hardware" | "system" | "programming" | "database" | "network" | "security" | "ai";
        price: number;
        year: number;
    };
    update(id: number, dto: UpdateBookDto): {
        title: string;
        author: string;
        category: "hardware" | "system" | "programming" | "database" | "network" | "security" | "ai";
        price: number;
        year: number;
    } & {
        id: number;
    } & {
        title?: string | undefined;
        author?: string | undefined;
        category?: "hardware" | "system" | "programming" | "database" | "network" | "security" | "ai" | undefined;
        price?: number | undefined;
        year?: number | undefined;
    };
    remove(id: number): void;
}
