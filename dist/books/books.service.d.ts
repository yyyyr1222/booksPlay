import { CreateBookDto, UpdateBookDto } from './schemas/book.schema';
type Book = CreateBookDto & {
    id: number;
};
export declare class BooksService {
    private books;
    private nextId;
    findAll(category: Book['category'] | undefined, page: number, limit: number): {
        data: Book[];
        meta: {
            page: number;
            limit: number;
            total: number;
            totalPages: number;
        };
    };
    search(q: string): Book[];
    findOne(id: number): Book;
    create(input: CreateBookDto): {
        id: number;
        title: string;
        author: string;
        category: "hardware" | "system" | "programming" | "database" | "network" | "security" | "ai";
        price: number;
        year: number;
    };
    update(id: number, changes: UpdateBookDto): {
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
export {};
