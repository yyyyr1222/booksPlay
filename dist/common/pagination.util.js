"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.MAX_LIMIT = void 0;
exports.parsePagination = parsePagination;
exports.paginate = paginate;
const common_1 = require("@nestjs/common");
exports.MAX_LIMIT = 50;
function parsePagination(page = '1', limit = '10') {
    const pageNumber = Number(page);
    const limitNumber = Number(limit);
    if (!Number.isInteger(pageNumber) || pageNumber < 1) {
        throw new common_1.BadRequestException('page ต้องเป็นจำนวนเต็มตั้งแต่ 1 ขึ้นไป');
    }
    if (!Number.isInteger(limitNumber) || limitNumber < 1 || limitNumber > exports.MAX_LIMIT) {
        throw new common_1.BadRequestException(`limit ต้องเป็นจำนวนเต็มระหว่าง 1 ถึง ${exports.MAX_LIMIT}`);
    }
    return { page: pageNumber, limit: limitNumber };
}
function paginate(items, page, limit) {
    const start = (page - 1) * limit;
    return {
        data: items.slice(start, start + limit),
        meta: {
            page,
            limit,
            total: items.length,
            totalPages: Math.ceil(items.length / limit),
        },
    };
}
//# sourceMappingURL=pagination.util.js.map