export const MENU_CATEGORIES = ['rice', 'noodle', 'drink', 'dessert'] as const;
export type MenuCategory = (typeof MENU_CATEGORIES)[number];

export type Menu = {
  id: number;
  name: string;
  shop: string;
  category: MenuCategory;
  price: number;
  spicyLevel: number;
};

export const menus: Menu[] = [
  { id: 1, name: 'ข้าวกะเพราหมูสับไข่ดาว', shop: 'ร้านป้าศรีอาหารตามสั่ง', category: 'rice', price: 55, spicyLevel: 3 },
  { id: 2, name: 'ข้าวผัดกุ้ง', shop: 'ร้านป้าศรีอาหารตามสั่ง', category: 'rice', price: 65, spicyLevel: 1 },
  { id: 3, name: 'ข้าวขาหมูพิเศษ', shop: 'ร้านขาหมูลุงชัย', category: 'rice', price: 60, spicyLevel: 0 },
  { id: 4, name: 'ก๋วยเตี๋ยวต้มยำสุโขทัย', shop: 'ร้านก๋วยเตี๋ยวแม่น้อย', category: 'noodle', price: 50, spicyLevel: 4 },
  { id: 5, name: 'บะหมี่หมูแดงแห้ง', shop: 'ร้านก๋วยเตี๋ยวแม่น้อย', category: 'noodle', price: 45, spicyLevel: 1 },
  { id: 6, name: 'ผัดไทยกุ้งสด', shop: 'ร้านป้าศรีอาหารตามสั่ง', category: 'noodle', price: 70, spicyLevel: 2 },
  { id: 7, name: 'ชาไทยเย็น', shop: 'ร้านกาแฟสดอินดี้', category: 'drink', price: 35, spicyLevel: 0 },
  { id: 8, name: 'อเมริกาโน่เย็น', shop: 'ร้านกาแฟสดอินดี้', category: 'drink', price: 40, spicyLevel: 0 },
  { id: 9, name: 'บัวลอยไข่หวาน', shop: 'ร้านขนมหวานยายติ๋ม', category: 'dessert', price: 30, spicyLevel: 0 },
  { id: 10, name: 'ข้าวเหนียวมะม่วง', shop: 'ร้านขนมหวานยายติ๋ม', category: 'dessert', price: 80, spicyLevel: 0 },
];
