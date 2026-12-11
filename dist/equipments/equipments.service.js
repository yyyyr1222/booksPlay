"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.EquipmentsService = void 0;
const common_1 = require("@nestjs/common");
const pagination_util_1 = require("../common/pagination.util");
const equipments_data_1 = require("./equipments.data");
let EquipmentsService = class EquipmentsService {
    constructor() {
        this.items = equipments_data_1.equipments.map((item) => ({ ...item }));
        this.nextId = 11;
    }
    findAll(type, status, page, limit) {
        let filtered = this.items;
        if (type) {
            filtered = filtered.filter((e) => e.type === type);
        }
        if (status) {
            filtered = filtered.filter((e) => e.status === status);
        }
        return (0, pagination_util_1.paginate)(filtered, page, limit);
    }
    search(keyword) {
        const k = keyword.trim().toLowerCase();
        return this.items.filter((e) => e.name.toLowerCase().includes(k));
    }
    findOne(id) {
        const equipment = this.items.find((e) => e.id === id);
        if (!equipment) {
            throw new common_1.NotFoundException(`ไม่พบอุปกรณ์รหัส ${id}`);
        }
        return equipment;
    }
    create(input) {
        const equipment = { id: this.nextId++, ...input };
        this.items.push(equipment);
        return equipment;
    }
    update(id, changes) {
        const equipment = this.findOne(id);
        Object.assign(equipment, changes);
        return equipment;
    }
    remove(id) {
        const equipment = this.findOne(id);
        this.items.splice(this.items.indexOf(equipment), 1);
    }
};
exports.EquipmentsService = EquipmentsService;
exports.EquipmentsService = EquipmentsService = __decorate([
    (0, common_1.Injectable)()
], EquipmentsService);
//# sourceMappingURL=equipments.service.js.map