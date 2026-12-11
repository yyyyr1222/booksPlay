import { INestApplication, VersioningType } from '@nestjs/common';
import { Test, TestingModule } from '@nestjs/testing';
import request from 'supertest';
import { AppModule } from '../src/app.module';

describe('Lab2-bookPlay E2E Tests (equipments, menus, bookings)', () => {
  let app: INestApplication;

  beforeAll(async () => {
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = moduleFixture.createNestApplication();
    app.enableVersioning({ type: VersioningType.URI });
    await app.init();
  });

  afterAll(async () => {
    await app.close();
  });

  // --------------------------------------------------------------------------
  // 1. EQUIPMENTS (/v1/equipments)
  // --------------------------------------------------------------------------
  describe('6.1 Equipments API (/v1/equipments)', () => {
    it('GET /v1/equipments?page=1&limit=3 -> 200', async () => {
      const res = await request(app.getHttpServer())
        .get('/v1/equipments?page=1&limit=3')
        .expect(200);
      expect(res.body.data).toHaveLength(3);
      expect(res.body.meta).toEqual({ page: 1, limit: 3, total: 10, totalPages: 4 });
    });

    it('GET /v1/equipments?type=sensor&status=available -> 200 (กรอง 2 เงื่อนไขพร้อมกัน)', async () => {
      const res = await request(app.getHttpServer())
        .get('/v1/equipments?type=sensor&status=available')
        .expect(200);
      expect(res.body.data.map((e: any) => e.id)).toEqual([6, 7]);
    });

    it('GET /v1/equipments?type=invalid -> 400', async () => {
      const res = await request(app.getHttpServer())
        .get('/v1/equipments?type=drone')
        .expect(400);
      expect(res.body.statusCode).toBe(400);
    });

    it('GET /v1/equipments?status=broken -> 400', async () => {
      const res = await request(app.getHttpServer())
        .get('/v1/equipments?status=broken')
        .expect(400);
      expect(res.body.statusCode).toBe(400);
    });

    it('GET /v1/equipments/search?q=sony -> 200', async () => {
      const res = await request(app.getHttpServer())
        .get('/v1/equipments/search?q=sony')
        .expect(200);
      expect(res.body.data).toHaveLength(1);
      expect(res.body.data[0].id).toBe(1);
    });

    it('POST /v1/equipments -> 201', async () => {
      const res = await request(app.getHttpServer())
        .post('/v1/equipments')
        .send({
          name: 'Nikon Z8 Camera',
          type: 'camera',
          status: 'available',
          pricePerDay: 1200,
          year: 2568,
        })
        .expect(201);
      expect(res.body.id).toBe(11);
    });

    it('POST /v1/equipments (invalid year) -> 400', async () => {
      await request(app.getHttpServer())
        .post('/v1/equipments')
        .send({
          name: 'Old Camera',
          type: 'camera',
          status: 'available',
          pricePerDay: 200,
          year: 2500,
        })
        .expect(400);
    });

    it('PATCH /v1/equipments/11 -> 200', async () => {
      const res = await request(app.getHttpServer())
        .patch('/v1/equipments/11')
        .send({ status: 'borrowed' })
        .expect(200);
      expect(res.body.status).toBe('borrowed');
    });

    it('DELETE /v1/equipments/11 -> 204', async () => {
      const res = await request(app.getHttpServer())
        .delete('/v1/equipments/11')
        .expect(204);
      expect(res.text).toBe('');
    });

    it('GET /v1/equipments/99 -> 404', async () => {
      const res = await request(app.getHttpServer())
        .get('/v1/equipments/99')
        .expect(404);
      expect(res.body.statusCode).toBe(404);
    });
  });

  // --------------------------------------------------------------------------
  // 2. MENUS (/v1/menus)
  // --------------------------------------------------------------------------
  describe('6.2 Menus API (/v1/menus)', () => {
    it('GET /v1/menus?page=1&limit=5 -> 200', async () => {
      const res = await request(app.getHttpServer())
        .get('/v1/menus?page=1&limit=5')
        .expect(200);
      expect(res.body.data).toHaveLength(5);
      expect(res.body.meta).toEqual({ page: 1, limit: 5, total: 10, totalPages: 2 });
    });

    it('GET /v1/menus?shop=ร้านป้าศรีอาหารตามสั่ง&maxPrice=65 -> 200 (กรอง 2 เงื่อนไข)', async () => {
      const res = await request(app.getHttpServer())
        .get('/v1/menus')
        .query({ shop: 'ร้านป้าศรีอาหารตามสั่ง', maxPrice: '65' })
        .expect(200);
      expect(res.body.data.map((m: any) => m.id)).toEqual([1, 2]);
    });

    it('GET /v1/menus?maxPrice=-10 -> 400', async () => {
      const res = await request(app.getHttpServer())
        .get('/v1/menus?maxPrice=-10')
        .expect(400);
      expect(res.body.statusCode).toBe(400);
    });

    it('GET /v1/menus?maxPrice=abc -> 400', async () => {
      const res = await request(app.getHttpServer())
        .get('/v1/menus?maxPrice=abc')
        .expect(400);
      expect(res.body.statusCode).toBe(400);
    });

    it('GET /v1/menus/search?q=กาแฟ -> 200', async () => {
      const res = await request(app.getHttpServer())
        .get('/v1/menus/search')
        .query({ q: 'กาแฟ' })
        .expect(200);
      expect(res.body.data.map((m: any) => m.id)).toEqual([7, 8]);
    });

    it('POST /v1/menus -> 201', async () => {
      const res = await request(app.getHttpServer())
        .post('/v1/menus')
        .send({
          name: 'ข้าวมันไก่ต้ม',
          shop: 'ร้านข้าวมันไก่เฮียตี๋',
          category: 'rice',
          price: 50,
          spicyLevel: 1,
        })
        .expect(201);
      expect(res.body.id).toBe(11);
    });

    it('PATCH /v1/menus/11 -> 200', async () => {
      const res = await request(app.getHttpServer())
        .patch('/v1/menus/11')
        .send({ price: 55 })
        .expect(200);
      expect(res.body.price).toBe(55);
    });

    it('DELETE /v1/menus/11 -> 204', async () => {
      const res = await request(app.getHttpServer())
        .delete('/v1/menus/11')
        .expect(204);
      expect(res.text).toBe('');
    });

    it('GET /v1/menus/99 -> 404', async () => {
      const res = await request(app.getHttpServer())
        .get('/v1/menus/99')
        .expect(404);
      expect(res.body.statusCode).toBe(404);
    });
  });

  // --------------------------------------------------------------------------
  // 3. BOOKINGS (/v1/bookings)
  // --------------------------------------------------------------------------
  describe('6.3 Bookings API (/v1/bookings)', () => {
    it('GET /v1/bookings?page=1&limit=4 -> 200', async () => {
      const res = await request(app.getHttpServer())
        .get('/v1/bookings?page=1&limit=4')
        .expect(200);
      expect(res.body.data).toHaveLength(4);
      expect(res.body.meta).toEqual({ page: 1, limit: 4, total: 10, totalPages: 3 });
    });

    it('GET /v1/bookings?room=R301&date=2026-12-01 -> 200 (กรอง 2 เงื่อนไข)', async () => {
      const res = await request(app.getHttpServer())
        .get('/v1/bookings?room=R301&date=2026-12-01')
        .expect(200);
      expect(res.body.data.map((b: any) => b.id)).toEqual([1, 2]);
    });

    it('GET /v1/bookings?date=01-12-2026 -> 400 (รูปแบบวันที่ผิด)', async () => {
      const res = await request(app.getHttpServer())
        .get('/v1/bookings?date=01-12-2026')
        .expect(400);
      expect(res.body.statusCode).toBe(400);
    });

    it('GET /v1/bookings/search?q=สมชาย -> 200', async () => {
      const res = await request(app.getHttpServer())
        .get('/v1/bookings/search')
        .query({ q: 'สมชาย' })
        .expect(200);
      expect(res.body.data.map((b: any) => b.id)).toEqual([1, 6]);
    });

    it('POST /v1/bookings -> 201', async () => {
      const res = await request(app.getHttpServer())
        .post('/v1/bookings')
        .send({
          room: 'R402',
          bookedBy: 'สุภาพร แสงทอง',
          date: '2026-12-10',
          startHour: 10,
          hours: 2,
        })
        .expect(201);
      expect(res.body.id).toBe(11);
    });

    it('POST /v1/bookings (startHour นอกช่วง 8-18) -> 400', async () => {
      await request(app.getHttpServer())
        .post('/v1/bookings')
        .send({
          room: 'R402',
          bookedBy: 'สุภาพร แสงทอง',
          date: '2026-12-10',
          startHour: 20,
          hours: 2,
        })
        .expect(400);
    });

    it('PATCH /v1/bookings/11 -> 200', async () => {
      const res = await request(app.getHttpServer())
        .patch('/v1/bookings/11')
        .send({ hours: 3 })
        .expect(200);
      expect(res.body.hours).toBe(3);
    });

    it('DELETE /v1/bookings/11 -> 204', async () => {
      const res = await request(app.getHttpServer())
        .delete('/v1/bookings/11')
        .expect(204);
      expect(res.text).toBe('');
    });

    it('GET /bookings/1 (ไม่ระบุเวอร์ชัน /v1) -> 404', async () => {
      await request(app.getHttpServer()).get('/bookings/1').expect(404);
    });
  });
});
