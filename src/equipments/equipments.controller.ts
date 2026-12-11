import {
  BadRequestException,
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  Param,
  ParseIntPipe,
  Patch,
  Post,
  Query,
} from '@nestjs/common';
import { parsePagination } from '../common/pagination.util';
import {
  EQUIPMENT_STATUSES,
  EQUIPMENT_TYPES,
  EquipmentStatus,
  EquipmentType,
} from './equipments.data';
import { EquipmentsService } from './equipments.service';
import { CreateEquipmentDto } from './dto/create-equipment.dto';
import { UpdateEquipmentDto } from './dto/update-equipment.dto';

@Controller({ path: 'equipments', version: '1' })
export class EquipmentsController {
  constructor(private readonly equipmentsService: EquipmentsService) {}

  private validatePayload(dto: Partial<CreateEquipmentDto>, isCreate: boolean) {
    if (!dto || typeof dto !== 'object') {
      throw new BadRequestException('ข้อมูล Body ไม่ถูกต้อง');
    }

    if (isCreate || dto.name !== undefined) {
      if (typeof dto.name !== 'string' || dto.name.trim().length < 1 || dto.name.trim().length > 120) {
        throw new BadRequestException('name ต้องเป็นข้อความความยาว 1 ถึง 120 อักขระ');
      }
    }

    if (isCreate || dto.type !== undefined) {
      if (!EQUIPMENT_TYPES.includes(dto.type as EquipmentType)) {
        throw new BadRequestException(
          `type ต้องเป็นหนึ่งใน: ${EQUIPMENT_TYPES.join(', ')}`,
        );
      }
    }

    if (isCreate || dto.status !== undefined) {
      if (!EQUIPMENT_STATUSES.includes(dto.status as EquipmentStatus)) {
        throw new BadRequestException(
          `status ต้องเป็นหนึ่งใน: ${EQUIPMENT_STATUSES.join(', ')}`,
        );
      }
    }

    if (isCreate || dto.pricePerDay !== undefined) {
      if (
        typeof dto.pricePerDay !== 'number' ||
        !Number.isInteger(dto.pricePerDay) ||
        dto.pricePerDay < 0 ||
        dto.pricePerDay > 5000
      ) {
        throw new BadRequestException('pricePerDay ต้องเป็นจำนวนเต็มตั้งแต่ 0 ถึง 5000');
      }
    }

    if (isCreate || dto.year !== undefined) {
      if (
        typeof dto.year !== 'number' ||
        !Number.isInteger(dto.year) ||
        dto.year < 2550 ||
        dto.year > 2569
      ) {
        throw new BadRequestException('year ต้องเป็นจำนวนเต็มตั้งแต่ 2550 ถึง 2569');
      }
    }
  }

  @Get()
  findAll(
    @Query('type') type?: string,
    @Query('status') status?: string,
    @Query('page') page = '1',
    @Query('limit') limit = '10',
  ) {
    const pagination = parsePagination(page, limit);

    if (type !== undefined && !EQUIPMENT_TYPES.includes(type as EquipmentType)) {
      throw new BadRequestException(
        `type ต้องเป็นหนึ่งใน: ${EQUIPMENT_TYPES.join(', ')}`,
      );
    }
    if (status !== undefined && !EQUIPMENT_STATUSES.includes(status as EquipmentStatus)) {
      throw new BadRequestException(
        `status ต้องเป็นหนึ่งใน: ${EQUIPMENT_STATUSES.join(', ')}`,
      );
    }

    return this.equipmentsService.findAll(
      type as EquipmentType | undefined,
      status as EquipmentStatus | undefined,
      pagination.page,
      pagination.limit,
    );
  }

  @Get('search')
  search(@Query('q') q?: string) {
    if (!q || q.trim() === '') {
      throw new BadRequestException('ต้องระบุคำค้น q ใน Query String');
    }
    return { data: this.equipmentsService.search(q) };
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.equipmentsService.findOne(id);
  }

  @Post()
  create(@Body() dto: CreateEquipmentDto) {
    this.validatePayload(dto, true);
    return this.equipmentsService.create({
      name: dto.name.trim(),
      type: dto.type,
      status: dto.status,
      pricePerDay: dto.pricePerDay,
      year: dto.year,
    });
  }

  @Patch(':id')
  update(@Param('id', ParseIntPipe) id: number, @Body() dto: UpdateEquipmentDto) {
    this.validatePayload(dto, false);
    const changes: UpdateEquipmentDto = { ...dto };
    if (changes.name !== undefined) {
      changes.name = changes.name.trim();
    }
    return this.equipmentsService.update(id, changes);
  }

  @Delete(':id')
  @HttpCode(204)
  remove(@Param('id', ParseIntPipe) id: number): void {
    this.equipmentsService.remove(id);
  }
}
