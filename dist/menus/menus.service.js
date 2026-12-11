"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.MenusService = void 0;
const common_1 = require("@nestjs/common");
const pagination_util_1 = require("../common/pagination.util");
const menus_data_1 = require("./menus.data");
let MenusService = class MenusService {
    constructor() {
        this.items = menus_data_1.menus.map((item) => ({ ...item }));
        this.nextId = 11;
    }
    findAll(shop, maxPrice, page, limit) {
        let filtered = this.items;
        if (shop) {
            const targetShop = shop.trim().toLowerCase();
            filtered = filtered.filter((m) => m.shop.toLowerCase() === targetShop);
        }
        if (maxPrice !== undefined) {
            filtered = filtered.filter((m) => m.price <= maxPrice);
        }
        return (0, pagination_util_1.paginate)(filtered, page, limit);
    }
    search(keyword) {
        const k = keyword.trim().toLowerCase();
        return this.items.filter((m) => {
            const text = `${m.name} ${m.shop}`.toLowerCase();
            return text.includes(k);
        });
    }
    findOne(id) {
        const menu = this.items.find((m) => m.id === id);
        if (!menu) {
            throw new common_1.NotFoundException(`ไม่พบรายการอาหารรหัส ${id}`);
        }
        return menu;
    }
    create(input) {
        const menu = { id: this.nextId++, ...input };
        this.items.push(menu);
        return menu;
    }
    update(id, changes) {
        const menu = this.findOne(id);
        Object.assign(menu, changes);
        return menu;
    }
    remove(id) {
        const menu = this.findOne(id);
        this.items.splice(this.items.indexOf(menu), 1);
    }
};
exports.MenusService = MenusService;
exports.MenusService = MenusService = __decorate([
    (0, common_1.Injectable)()
], MenusService);
//# sourceMappingURL=menus.service.js.map