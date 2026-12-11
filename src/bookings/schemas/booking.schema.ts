import { z } from 'zod';
import { BOOKING_ROOMS } from '../bookings.data';

const DateSchema = z
  .string()
  .regex(/^\d{4}-\d{2}-\d{2}$/, 'วันที่ต้องอยู่ในรูปแบบ YYYY-MM-DD')
  .refine((value) => {
    const [y, m, d] = value.split('-').map(Number);
    const dt = new Date(Date.UTC(y, m - 1, d));
    return dt.getUTCFullYear() === y && dt.getUTCMonth() === m - 1 && dt.getUTCDate() === d;
  }, 'ไม่มีวันที่นี้อยู่จริงในปฏิทิน');

const BookingFields = z.object({
  room: z.enum(BOOKING_ROOMS),
  bookedBy: z.string().trim().min(1, 'ต้องระบุชื่อผู้จอง').max(80),
  date: DateSchema,
  startHour: z.number().int().min(8).max(18),
  hours: z.number().int().min(1).max(4),
});

const END_RULE = { message: 'เวลาสิ้นสุดต้องไม่เกิน 20 นาฬิกา', path: ['hours'] };

export const CreateBookingSchema = BookingFields.refine(
  (d) => d.startHour + d.hours <= 20,
  END_RULE,
);

export const UpdateBookingSchema = BookingFields.partial()
  .strict()
  .refine((d) => Object.keys(d).length > 0, {
    message: 'ต้องระบุข้อมูลที่ต้องการแก้ไขอย่างน้อย 1 เขตข้อมูล',
  });

export const QueryBookingsSchema = z.object({
  room: z.enum(BOOKING_ROOMS).optional(),
  date: DateSchema.optional(),
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(50).default(10),
});

export const SearchBookingsSchema = z.object({
  q: z.string({ error: 'ต้องระบุคำค้น q ใน Query String' })
    .trim().min(1, 'ต้องระบุคำค้น q ใน Query String'),
});

export type CreateBookingDto = z.infer<typeof CreateBookingSchema>;
export type UpdateBookingDto = z.infer<typeof UpdateBookingSchema>;
export type QueryBookingsDto = z.infer<typeof QueryBookingsSchema>;
export type SearchBookingsDto = z.infer<typeof SearchBookingsSchema>;
