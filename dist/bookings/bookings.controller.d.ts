import { BookingsService } from './bookings.service';
import { type CreateBookingDto, type UpdateBookingDto, type QueryBookingsDto, type SearchBookingsDto } from './schemas/booking.schema';
export declare class BookingsController {
    private readonly service;
    constructor(service: BookingsService);
    findAll(query: QueryBookingsDto): {
        data: import("./bookings.data").Booking[];
        meta: {
            page: number;
            limit: number;
            total: number;
            totalPages: number;
        };
    };
    search(query: SearchBookingsDto): {
        data: import("./bookings.data").Booking[];
    };
    findOne(id: number): import("./bookings.data").Booking;
    create(dto: CreateBookingDto): import("./bookings.data").Booking;
    update(id: number, dto: UpdateBookingDto): import("./bookings.data").Booking;
    remove(id: number): void;
}
