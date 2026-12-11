import { Injectable, NotFoundException } from '@nestjs/common';
import { paginate } from '../common/pagination.util';
import { Equipment, EquipmentStatus, EquipmentType, equipments } from './equipments.data';

@Injectable()
export class EquipmentsService {
  private items: Equipment[] = equipments.map((item) => ({ ...item }));
  private nextId = 11;

  findAll(
    type: EquipmentType | undefined,
    status: EquipmentStatus | undefined,
    page: number,
    limit: number,
  ) {
    let filtered = this.items;
    if (type) {
      filtered = filtered.filter((e) => e.type === type);
    }
    if (status) {
      filtered = filtered.filter((e) => e.status === status);
    }
    return paginate(filtered, page, limit);
  }

  search(keyword: string): Equipment[] {
    const k = keyword.trim().toLowerCase();
    return this.items.filter((e) => e.name.toLowerCase().includes(k));
  }

  findOne(id: number): Equipment {
    const equipment = this.items.find((e) => e.id === id);
    if (!equipment) {
      throw new NotFoundException(`ไม่พบอุปกรณ์รหัส ${id}`);
    }
    return equipment;
  }

  create(input: Omit<Equipment, 'id'>): Equipment {
    const equipment: Equipment = { id: this.nextId++, ...input };
    this.items.push(equipment);
    return equipment;
  }

  update(id: number, changes: Partial<Omit<Equipment, 'id'>>): Equipment {
    const equipment = this.findOne(id);
    Object.assign(equipment, changes);
    return equipment;
  }

  remove(id: number): void {
    const equipment = this.findOne(id);
    this.items.splice(this.items.indexOf(equipment), 1);
  }
}
