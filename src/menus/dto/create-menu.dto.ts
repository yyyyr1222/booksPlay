import { MenuCategory } from '../menus.data';

export class CreateMenuDto {
  name: string;
  shop: string;
  category: MenuCategory;
  price: number;
  spicyLevel: number;
}
