export const EQUIPMENT_TYPES = ['camera', 'laptop', 'sensor', 'projector'] as const;
export type EquipmentType = (typeof EQUIPMENT_TYPES)[number];

export const EQUIPMENT_STATUSES = ['available', 'borrowed', 'repair'] as const;
export type EquipmentStatus = (typeof EQUIPMENT_STATUSES)[number];

export type Equipment = {
  id: number;
  name: string;
  type: EquipmentType;
  status: EquipmentStatus;
  pricePerDay: number;
  year: number;
};

export const equipments: Equipment[] = [
  { id: 1, name: 'Sony Alpha A7 IV', type: 'camera', status: 'available', pricePerDay: 800, year: 2566 },
  { id: 2, name: 'Canon EOS R6 Mark II', type: 'camera', status: 'borrowed', pricePerDay: 750, year: 2565 },
  { id: 3, name: 'MacBook Pro 14 M3', type: 'laptop', status: 'available', pricePerDay: 600, year: 2567 },
  { id: 4, name: 'Dell XPS 15 Lab Edition', type: 'laptop', status: 'borrowed', pricePerDay: 500, year: 2564 },
  { id: 5, name: 'ThinkPad X1 Carbon Gen 11', type: 'laptop', status: 'repair', pricePerDay: 450, year: 2563 },
  { id: 6, name: 'Arduino Ultrasonic Sensor Kit', type: 'sensor', status: 'available', pricePerDay: 100, year: 2565 },
  { id: 7, name: 'LiDAR Distance Sensor RPLIDAR', type: 'sensor', status: 'available', pricePerDay: 350, year: 2566 },
  { id: 8, name: 'Thermal IR Camera Sensor', type: 'sensor', status: 'repair', pricePerDay: 400, year: 2562 },
  { id: 9, name: 'Epson EB-X51 Projector', type: 'projector', status: 'available', pricePerDay: 550, year: 2564 },
  { id: 10, name: 'BenQ 4K Lab Projector', type: 'projector', status: 'borrowed', pricePerDay: 900, year: 2568 },
];
