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
exports.MenusController = void 0;
const common_1 = require("@nestjs/common");
const pagination_util_1 = require("../common/pagination.util");
const menus_data_1 = require("./menus.data");
const menus_service_1 = require("./menus.service");
const create_menu_dto_1 = require("./dto/create-menu.dto");
const update_menu_dto_1 = require("./dto/update-menu.dto");
let MenusController = class MenusController {
    constructor(menusService) {
        this.menusService = menusService;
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
        if (isCreate || dto.shop !== undefined) {
            if (typeof dto.shop !== 'string' || dto.shop.trim().length < 1 || dto.shop.trim().length > 60) {
                throw new common_1.BadRequestException('shop ต้องเป็นข้อความความยาว 1 ถึง 60 อักขระ');
            }
        }
        if (isCreate || dto.category !== undefined) {
            if (!menus_data_1.MENU_CATEGORIES.includes(dto.category)) {
                throw new common_1.BadRequestException(`category ต้องเป็นหนึ่งใน: ${menus_data_1.MENU_CATEGORIES.join(', ')}`);
            }
        }
        if (isCreate || dto.price !== undefined) {
            if (typeof dto.price !== 'number' ||
                !Number.isInteger(dto.price) ||
                dto.price < 10 ||
                dto.price > 500) {
                throw new common_1.BadRequestException('price ต้องเป็นจำนวนเต็มตั้งแต่ 10 ถึง 500');
            }
        }
        if (isCreate || dto.spicyLevel !== undefined) {
            if (typeof dto.spicyLevel !== 'number' ||
                !Number.isInteger(dto.spicyLevel) ||
                dto.spicyLevel < 0 ||
                dto.spicyLevel > 5) {
                throw new common_1.BadRequestException('spicyLevel ต้องเป็นจำนวนเต็มตั้งแต่ 0 ถึง 5');
            }
        }
    }
    findAll(shop, maxPrice, page = '1', limit = '10') {
        const pagination = (0, pagination_util_1.parsePagination)(page, limit);
        let maxPriceNumber = undefined;
        if (maxPrice !== undefined) {
            if (maxPrice.trim() === '') {
                throw new common_1.BadRequestException('maxPrice ต้องเป็นจำนวนเต็มตั้งแต่ 0 ขึ้นไป');
            }
            maxPriceNumber = Number(maxPrice);
            if (!Number.isInteger(maxPriceNumber) || maxPriceNumber < 0) {
                throw new common_1.BadRequestException('maxPrice ต้องเป็นจำนวนเต็มตั้งแต่ 0 ขึ้นไป');
            }
        }
        return this.menusService.findAll(shop, maxPriceNumber, pagination.page, pagination.limit);
    }
    search(q) {
        if (!q || q.trim() === '') {
            throw new common_1.BadRequestException('ต้องระบุคำค้น q ใน Query String');
        }
        return { data: this.menusService.search(q) };
    }
    findOne(id) {
        return this.menusService.findOne(id);
    }
    create(dto) {
        this.validatePayload(dto, true);
        return this.menusService.create({
            name: dto.name.trim(),
            shop: dto.shop.trim(),
            category: dto.category,
            price: dto.price,
            spicyLevel: dto.spicyLevel,
        });
    }
    update(id, dto) {
        this.validatePayload(dto, false);
        const changes = { ...dto };
        if (changes.name !== undefined) {
            changes.name = changes.name.trim();
        }
        if (changes.shop !== undefined) {
            changes.shop = changes.shop.trim();
        }
        return this.menusService.update(id, changes);
    }
    remove(id) {
        this.menusService.remove(id);
    }
};
exports.MenusController = MenusController;
__decorate([
    (0, common_1.Get)(),
    __param(0, (0, common_1.Query)('shop')),
    __param(1, (0, common_1.Query)('maxPrice')),
    __param(2, (0, common_1.Query)('page')),
    __param(3, (0, common_1.Query)('limit')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String, Object, Object]),
    __metadata("design:returntype", void 0)
], MenusController.prototype, "findAll", null);
__decorate([
    (0, common_1.Get)('search'),
    __param(0, (0, common_1.Query)('q')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], MenusController.prototype, "search", null);
__decorate([
    (0, common_1.Get)(':id'),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", void 0)
], MenusController.prototype, "findOne", null);
__decorate([
    (0, common_1.Post)(),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [create_menu_dto_1.CreateMenuDto]),
    __metadata("design:returntype", void 0)
], MenusController.prototype, "create", null);
__decorate([
    (0, common_1.Patch)(':id'),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, update_menu_dto_1.UpdateMenuDto]),
    __metadata("design:returntype", void 0)
], MenusController.prototype, "update", null);
__decorate([
    (0, common_1.Delete)(':id'),
    (0, common_1.HttpCode)(204),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", void 0)
], MenusController.prototype, "remove", null);
exports.MenusController = MenusController = __decorate([
    (0, common_1.Controller)({ path: 'menus', version: '1' }),
    __metadata("design:paramtypes", [menus_service_1.MenusService])
], MenusController);
//# sourceMappingURL=menus.controller.js.map