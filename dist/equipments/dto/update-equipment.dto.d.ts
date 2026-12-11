import { EquipmentStatus, EquipmentType } from '../equipments.data';
export declare class UpdateEquipmentDto {
    name?: string;
    type?: EquipmentType;
    status?: EquipmentStatus;
    pricePerDay?: number;
    year?: number;
}
