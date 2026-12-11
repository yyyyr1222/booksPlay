import { EquipmentStatus, EquipmentType } from '../equipments.data';

export class UpdateEquipmentDto {
  name?: string;
  type?: EquipmentType;
  status?: EquipmentStatus;
  pricePerDay?: number;
  year?: number;
}
