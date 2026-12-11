"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.SearchBookingsSchema = exports.QueryBookingsSchema = exports.UpdateBookingSchema = exports.CreateBookingSchema = void 0;
const zod_1 = require("zod");
const bookings_data_1 = require("../bookings.data");
const DateSchema = zod_1.z
    .string()
    .regex(/^\d{4}-\d{2}-\d{2}$/, 'วันที่ต้องอยู่ในรูปแบบ YYYY-MM-DD')
    .refine((value) => {
    const [y, m, d] = value.split('-').map(Number);
    const dt = new Date(Date.UTC(y, m - 1, d));
    return dt.getUTCFullYear() === y && dt.getUTCMonth() === m - 1 && dt.getUTCDate() === d;
}, 'ไม่มีวันที่นี้อยู่จริงในปฏิทิน');
const BookingFields = zod_1.z.object({
    room: zod_1.z.enum(bookings_data_1.BOOKING_ROOMS),
    bookedBy: zod_1.z.string().trim().min(1, 'ต้องระบุชื่อผู้จอง').max(80),
    date: DateSchema,
    startHour: zod_1.z.number().int().min(8).max(18),
    hours: zod_1.z.number().int().min(1).max(4),
});
const END_RULE = { message: 'เวลาสิ้นสุดต้องไม่เกิน 20 นาฬิกา', path: ['hours'] };
exports.CreateBookingSchema = BookingFields.refine((d) => d.startHour + d.hours <= 20, END_RULE);
exports.UpdateBookingSchema = BookingFields.partial()
    .strict()
    .refine((d) => Object.keys(d).length > 0, {
    message: 'ต้องระบุข้อมูลที่ต้องการแก้ไขอย่างน้อย 1 เขตข้อมูล',
});
exports.QueryBookingsSchema = zod_1.z.object({
    room: zod_1.z.enum(bookings_data_1.BOOKING_ROOMS).optional(),
    date: DateSchema.optional(),
    page: zod_1.z.coerce.number().int().min(1).default(1),
    limit: zod_1.z.coerce.number().int().min(1).max(50).default(10),
});
exports.SearchBookingsSchema = zod_1.z.object({
    q: zod_1.z.string({ error: 'ต้องระบุคำค้น q ใน Query String' })
        .trim().min(1, 'ต้องระบุคำค้น q ใน Query String'),
});
//# sourceMappingURL=booking.schema.js.map