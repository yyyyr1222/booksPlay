import { EquipmentStatus, EquipmentType } from '../equipments.data';
export declare class CreateEquipmentDto {
    name: string;
    type: EquipmentType;
    status: EquipmentStatus;
    pricePerDay: number;
    year: number;
}
