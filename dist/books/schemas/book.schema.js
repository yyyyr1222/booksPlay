"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.SearchBooksSchema = exports.QueryBooksSchema = exports.UpdateBookSchema = exports.CreateBookSchema = exports.BookCategorySchema = void 0;
const zod_1 = require("zod");
exports.BookCategorySchema = zod_1.z.enum([
    'hardware', 'system', 'programming', 'database', 'network', 'security', 'ai',
]);
exports.CreateBookSchema = zod_1.z.object({
    title: zod_1.z.string().trim().min(1, 'ต้องระบุชื่อหนังสือ').max(150),
    author: zod_1.z.string().trim().min(1, 'ต้องระบุชื่อผู้แต่ง').max(100),
    category: exports.BookCategorySchema,
    price: zod_1.z.number().int('ราคาต้องเป็นจำนวนเต็ม').min(0, 'ราคาต้องไม่ติดลบ').max(10000),
    year: zod_1.z.number().int().min(2500).max(2600),
});
exports.UpdateBookSchema = exports.CreateBookSchema.partial()
    .strict()
    .refine((data) => Object.keys(data).length > 0, {
    message: 'ต้องระบุข้อมูลที่ต้องการแก้ไขอย่างน้อย 1 เขตข้อมูล',
});
exports.QueryBooksSchema = zod_1.z.object({
    category: exports.BookCategorySchema.optional(),
    page: zod_1.z.coerce.number().int('page ต้องเป็นจำนวนเต็ม')
        .min(1, 'page ต้องเป็นจำนวนเต็มตั้งแต่ 1 ขึ้นไป').default(1),
    limit: zod_1.z.coerce.number().int('limit ต้องเป็นจำนวนเต็ม')
        .min(1, 'limit ต้องเป็นจำนวนเต็มตั้งแต่ 1 ขึ้นไป')
        .max(50, 'limit ต้องเป็นจำนวนเต็มระหว่าง 1 ถึง 50').default(10),
});
exports.SearchBooksSchema = zod_1.z.object({
    q: zod_1.z.string({ error: 'ต้องระบุคำค้น q ใน Query String' })
        .trim().min(1, 'ต้องระบุคำค้น q ใน Query String'),
});
//# sourceMappingURL=book.schema.js.map