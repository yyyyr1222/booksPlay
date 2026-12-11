"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.EquipmentsController = void 0;
const common_1 = require("@nestjs/common");
const pagination_util_1 = require("../common/pagination.util");
const equipments_data_1 = require("./equipments.data");
const equipments_service_1 = require("./equipments.service");
const create_equipment_dto_1 = require("./dto/create-equipment.dto");
const update_equipment_dto_1 = require("./dto/update-equipment.dto");
let EquipmentsController = class EquipmentsController {
    constructor(equipmentsService) {
        this.equipmentsService = equipmentsService;
    }
    validatePayload(dto, isCreate) {
        if (!dto || typeof dto !== 'object') {
            throw new common_1.BadRequestException('ข้อมูล Body ไม่ถูกต้อง');
        }
        if (isCreate || dto.name !== undefined) {
            if (typeof dto.name !== 'string' || dto.name.trim().length < 1 || dto.name.trim().length > 120) {
                throw new common_1.BadRequestException('name ต้องเป็นข้อความความยาว 1 ถึง 120 อักขระ');
            }
        }
        if (isCreate || dto.type !== undefined) {
            if (!equipments_data_1.EQUIPMENT_TYPES.includes(dto.type)) {
                throw new common_1.BadRequestException(`type ต้องเป็นหนึ่งใน: ${equipments_data_1.EQUIPMENT_TYPES.join(', ')}`);
            }
        }
        if (isCreate || dto.status !== undefined) {
            if (!equipments_data_1.EQUIPMENT_STATUSES.includes(dto.status)) {
                throw new common_1.BadRequestException(`status ต้องเป็นหนึ่งใน: ${equipments_data_1.EQUIPMENT_STATUSES.join(', ')}`);
            }
        }
        if (isCreate || dto.pricePerDay !== undefined) {
            if (typeof dto.pricePerDay !== 'number' ||
                !Number.isInteger(dto.pricePerDay) ||
                dto.pricePerDay < 0 ||
                dto.pricePerDay > 5000) {
                throw new common_1.BadRequestException('pricePerDay ต้องเป็นจำนวนเต็มตั้งแต่ 0 ถึง 5000');
            }
        }
        if (isCreate || dto.year !== undefined) {
            if (typeof dto.year !== 'number' ||
                !Number.isInteger(dto.year) ||
                dto.year < 2550 ||
                dto.year > 2569) {
                throw new common_1.BadRequestException('year ต้องเป็นจำนวนเต็มตั้งแต่ 2550 ถึง 2569');
            }
        }
    }
    findAll(type, status, page = '1', limit = '10') {
        const pagination = (0, pagination_util_1.parsePagination)(page, limit);
        if (type !== undefined && !equipments_data_1.EQUIPMENT_TYPES.includes(type)) {
            throw new common_1.BadRequestException(`type ต้องเป็นหนึ่งใน: ${equipments_data_1.EQUIPMENT_TYPES.join(', ')}`);
        }
        if (status !== undefined && !equipments_data_1.EQUIPMENT_STATUSES.includes(status)) {
            throw new common_1.BadRequestException(`status ต้องเป็นหนึ่งใน: ${equipments_data_1.EQUIPMENT_STATUSES.join(', ')}`);
        }
        return this.equipmentsService.findAll(type, status, pagination.page, pagination.limit);
    }
    search(q) {
        if (!q || q.trim() === '') {
            throw new common_1.BadRequestException('ต้องระบุคำค้น q ใน Query String');
        }
        return { data: this.equipmentsService.search(q) };
    }
    findOne(id) {
        return this.equipmentsService.findOne(id);
    }
    create(dto) {
        this.validatePayload(dto, true);
        return this.equipmentsService.create({
            name: dto.name.trim(),
            type: dto.type,
            status: dto.status,
            pricePerDay: dto.pricePerDay,
            year: dto.year,
        });
    }
    update(id, dto) {
        this.validatePayload(dto, false);
        const changes = { ...dto };
        if (changes.name !== undefined) {
            changes.name = changes.name.trim();
        }
        return this.equipmentsService.update(id, changes);
    }
    remove(id) {
        this.equipmentsService.remove(id);
    }
};
exports.EquipmentsController = EquipmentsController;
__decorate([
    (0, common_1.Get)(),
    __param(0, (0, common_1.Query)('type')),
    __param(1, (0, common_1.Query)('status')),
    __param(2, (0, common_1.Query)('page')),
    __param(3, (0, common_1.Query)('limit')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String, Object, Object]),
    __metadata("design:returntype", void 0)
], EquipmentsController.prototype, "findAll", null);
__decorate([
    (0, common_1.Get)('search'),
    __param(0, (0, common_1.Query)('q')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], EquipmentsController.prototype, "search", null);
__decorate([
    (0, common_1.Get)(':id'),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", void 0)
], EquipmentsController.prototype, "findOne", null);
__decorate([
    (0, common_1.Post)(),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [create_equipment_dto_1.CreateEquipmentDto]),
    __metadata("design:returntype", void 0)
], EquipmentsController.prototype, "create", null);
__decorate([
    (0, common_1.Patch)(':id'),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, update_equipment_dto_1.UpdateEquipmentDto]),
    __metadata("design:returntype", void 0)
], EquipmentsController.prototype, "update", null);
__decorate([
    (0, common_1.Delete)(':id'),
    (0, common_1.HttpCode)(204),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", void 0)
], EquipmentsController.prototype, "remove", null);
exports.EquipmentsController = EquipmentsController = __decorate([
    (0, common_1.Controller)({ path: 'equipments', version: '1' }),
    __metadata("design:paramtypes", [equipments_service_1.EquipmentsService])
], EquipmentsController);
//# sourceMappingURL=equipments.controller.js.map