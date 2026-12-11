"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.BooksService = void 0;
const common_1 = require("@nestjs/common");
const pagination_util_1 = require("../common/pagination.util");
let BooksService = class BooksService {
    constructor() {
        this.books = Array.from({ length: 10 }, (_, i) => ({
            id: i + 1,
            title: `หนังสือเล่มที่ ${i + 1}`,
            author: 'ผู้แต่ง',
            category: 'programming',
            price: 200,
            year: 2567,
        }));
        this.nextId = 11;
    }
    findAll(category, page, limit) {
        const items = category
            ? this.books.filter((b) => b.category === category)
            : this.books;
        return (0, pagination_util_1.paginate)(items, page, limit);
    }
    search(q) {
        const k = q.toLowerCase();
        return this.books.filter((b) => b.title.toLowerCase().includes(k));
    }
    findOne(id) {
        const book = this.books.find((b) => b.id === id);
        if (!book)
            throw new common_1.NotFoundException(`ไม่พบหนังสือรหัส ${id}`);
        return book;
    }
    create(input) {
        const book = { ...input, id: this.nextId++ };
        this.books.push(book);
        return book;
    }
    update(id, changes) {
        return Object.assign(this.findOne(id), changes);
    }
    remove(id) {
        this.books.splice(this.books.indexOf(this.findOne(id)), 1);
    }
};
exports.BooksService = BooksService;
exports.BooksService = BooksService = __decorate([
    (0, common_1.Injectable)()
], BooksService);
//# sourceMappingURL=books.service.js.map