import { MenusService } from './menus.service';
import { CreateMenuDto } from './dto/create-menu.dto';
import { UpdateMenuDto } from './dto/update-menu.dto';
export declare class MenusController {
    private readonly menusService;
    constructor(menusService: MenusService);
    private validatePayload;
    findAll(shop?: string, maxPrice?: string, page?: string, limit?: string): {
        data: import("./menus.data").Menu[];
        meta: {
            page: number;
            limit: number;
            total: number;
            totalPages: number;
        };
    };
    search(q?: string): {
        data: import("./menus.data").Menu[];
    };
    findOne(id: number): import("./menus.data").Menu;
    create(dto: CreateMenuDto): import("./menus.data").Menu;
    update(id: number, dto: UpdateMenuDto): import("./menus.data").Menu;
    remove(id: number): void;
}
