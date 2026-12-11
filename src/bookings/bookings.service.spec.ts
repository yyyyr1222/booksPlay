import { NotFoundException } from '@nestjs/common';
import { BookingsService } from './bookings.service';

describe('BookingsService (Unit Tests)', () => {
  let service: BookingsService;

  beforeEach(() => {
    service = new BookingsService();
  });

  it('should filter by both room and date', () => {
    const res = service.findAll('R301', '2026-12-01', 1, 10);
    expect(res.data.map((b) => b.id)).toEqual([1, 2]);
  });

  it('should search by bookedBy', () => {
    const res = service.search('สมชาย');
    expect(res.map((b) => b.id)).toEqual([1, 6]);
  });

  it('should throw NotFoundException for unknown id', () => {
    expect(() => service.findOne(99)).toThrow(NotFoundException);
  });
});
