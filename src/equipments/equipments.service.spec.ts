import { NotFoundException } from '@nestjs/common';
import { EquipmentsService } from './equipments.service';

describe('EquipmentsService (Unit Tests)', () => {
  let service: EquipmentsService;

  beforeEach(() => {
    service = new EquipmentsService();
  });

  it('should return paginated equipments', () => {
    const res = service.findAll(undefined, undefined, 1, 4);
    expect(res.data).toHaveLength(4);
    expect(res.meta).toEqual({ page: 1, limit: 4, total: 10, totalPages: 3 });
  });

  it('should filter by both type and status', () => {
    const res = service.findAll('sensor', 'available', 1, 10);
    expect(res.data.map((e) => e.id)).toEqual([6, 7]);
  });

  it('should search by name case-insensitively', () => {
    const res = service.search('macbook');
    expect(res).toHaveLength(1);
    expect(res[0].id).toBe(3);
  });

  it('should throw NotFoundException for unknown id', () => {
    expect(() => service.findOne(99)).toThrow(NotFoundException);
  });
});
