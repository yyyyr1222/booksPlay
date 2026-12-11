"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.BookingsService = void 0;
const common_1 = require("@nestjs/common");
const pagination_util_1 = require("../common/pagination.util");
const bookings_data_1 = require("./bookings.data");
let BookingsService = class BookingsService {
    constructor() {
        this.items = bookings_data_1.bookings.map((item) => ({ ...item }));
        this.nextId = 11;
    }
    findAll(room, date, page, limit) {
        let filtered = this.items;
        if (room) {
            filtered = filtered.filter((b) => b.room === room);
        }
        if (date) {
            filtered = filtered.filter((b) => b.date === date);
        }
        return (0, pagination_util_1.paginate)(filtered, page, limit);
    }
    search(keyword) {
        const k = keyword.trim().toLowerCase();
        return this.items.filter((b) => b.bookedBy.toLowerCase().includes(k));
    }
    findOne(id) {
        const booking = this.items.find((b) => b.id === id);
        if (!booking) {
            throw new common_1.NotFoundException(`ไม่พบการจองรหัส ${id}`);
        }
        return booking;
    }
    create(input) {
        const booking = { id: this.nextId++, ...input };
        this.items.push(booking);
        return booking;
    }
    update(id, changes) {
        const booking = this.findOne(id);
        const merged = { ...booking, ...changes };
        if (merged.startHour + merged.hours > 20) {
            throw new common_1.BadRequestException({
                statusCode: 400,
                message: 'ข้อมูลที่ส่งมาไม่ถูกต้อง',
                errors: [{ field: 'hours', message: 'เวลาสิ้นสุดต้องไม่เกิน 20 นาฬิกา' }],
            });
        }
        Object.assign(booking, changes);
        return booking;
    }
    remove(id) {
        const booking = this.findOne(id);
        this.items.splice(this.items.indexOf(booking), 1);
    }
};
exports.BookingsService = BookingsService;
exports.BookingsService = BookingsService = __decorate([
    (0, common_1.Injectable)()
], BookingsService);
//# sourceMappingURL=bookings.service.js.map