import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { paginate } from '../common/pagination.util';
import { Booking, BookingRoom, bookings } from './bookings.data';

@Injectable()
export class BookingsService {
  private items: Booking[] = bookings.map((item) => ({ ...item }));
  private nextId = 11;

  findAll(
    room: BookingRoom | undefined,
    date: string | undefined,
    page: number,
    limit: number,
  ) {
    let filtered = this.items;
    if (room) {
      filtered = filtered.filter((b) => b.room === room);
    }
    if (date) {
      filtered = filtered.filter((b) => b.date === date);
    }
    return paginate(filtered, page, limit);
  }

  search(keyword: string): Booking[] {
    const k = keyword.trim().toLowerCase();
    return this.items.filter((b) => b.bookedBy.toLowerCase().includes(k));
  }

  findOne(id: number): Booking {
    const booking = this.items.find((b) => b.id === id);
    if (!booking) {
      throw new NotFoundException(`ไม่พบการจองรหัส ${id}`);
    }
    return booking;
  }

  create(input: Omit<Booking, 'id'>): Booking {
    const booking: Booking = { id: this.nextId++, ...input };
    this.items.push(booking);
    return booking;
  }

  update(id: number, changes: Partial<Omit<Booking, 'id'>>): Booking {
    const booking = this.findOne(id);
    // PATCH อาจส่งมาแค่ค่าเดียว จึงต้องตรวจกฎเวลากับข้อมูลที่รวมแล้ว
    const merged = { ...booking, ...changes };
    if (merged.startHour + merged.hours > 20) {
      throw new BadRequestException({
        statusCode: 400,
        message: 'ข้อมูลที่ส่งมาไม่ถูกต้อง',
        errors: [{ field: 'hours', message: 'เวลาสิ้นสุดต้องไม่เกิน 20 นาฬิกา' }],
      });
    }
    Object.assign(booking, changes);
    return booking;
  }

  remove(id: number): void {
    const booking = this.findOne(id);
    this.items.splice(this.items.indexOf(booking), 1);
  }
}
