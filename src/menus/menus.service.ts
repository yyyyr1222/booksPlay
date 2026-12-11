import { Injectable, NotFoundException } from '@nestjs/common';
import { paginate } from '../common/pagination.util';
import { Menu, menus } from './menus.data';

@Injectable()
export class MenusService {
  private items: Menu[] = menus.map((item) => ({ ...item }));
  private nextId = 11;

  findAll(
    shop: string | undefined,
    maxPrice: number | undefined,
    page: number,
    limit: number,
  ) {
    let filtered = this.items;
    if (shop) {
      const targetShop = shop.trim().toLowerCase();
      filtered = filtered.filter((m) => m.shop.toLowerCase() === targetShop);
    }
    if (maxPrice !== undefined) {
      filtered = filtered.filter((m) => m.price <= maxPrice);
    }
    return paginate(filtered, page, limit);
  }

  search(keyword: string): Menu[] {
    const k = keyword.trim().toLowerCase();
    return this.items.filter((m) => {
      const text = `${m.name} ${m.shop}`.toLowerCase();
      return text.includes(k);
    });
  }

  findOne(id: number): Menu {
    const menu = this.items.find((m) => m.id === id);
    if (!menu) {
      throw new NotFoundException(`ไม่พบรายการอาหารรหัส ${id}`);
    }
    return menu;
  }

  create(input: Omit<Menu, 'id'>): Menu {
    const menu: Menu = { id: this.nextId++, ...input };
    this.items.push(menu);
    return menu;
  }

  update(id: number, changes: Partial<Omit<Menu, 'id'>>): Menu {
    const menu = this.findOne(id);
    Object.assign(menu, changes);
    return menu;
  }

  remove(id: number): void {
    const menu = this.findOne(id);
    this.items.splice(this.items.indexOf(menu), 1);
  }
}
