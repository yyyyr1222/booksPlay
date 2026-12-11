import { NotFoundException } from '@nestjs/common';
import { MenusService } from './menus.service';

describe('MenusService (Unit Tests)', () => {
  let service: MenusService;

  beforeEach(() => {
    service = new MenusService();
  });

  it('should filter by both shop and maxPrice', () => {
    const res = service.findAll('ร้านป้าศรีอาหารตามสั่ง', 65, 1, 10);
    expect(res.data.map((m) => m.id)).toEqual([1, 2]);
  });

  it('should search by name and shop', () => {
    const res = service.search('กาแฟ');
    expect(res.map((m) => m.id)).toEqual([7, 8]);
  });

  it('should throw NotFoundException for unknown id', () => {
    expect(() => service.findOne(99)).toThrow(NotFoundException);
  });
});
