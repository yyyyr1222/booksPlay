import { Module } from '@nestjs/common';
import { EquipmentsModule } from './equipments/equipments.module';
import { MenusModule } from './menus/menus.module';
import { BookingsModule } from './bookings/bookings.module';
import { BooksModule } from './books/books.module';

@Module({
  imports: [EquipmentsModule, MenusModule, BookingsModule, BooksModule],
})
export class AppModule {}
