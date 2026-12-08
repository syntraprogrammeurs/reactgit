import 'dotenv/config';
import { INestApplication } from '@nestjs/common';
import { Test, TestingModule } from '@nestjs/testing';
import request from 'supertest';
import { App } from 'supertest/types.js';
import { AppModule } from './../src/app.module.js';
import { configureApp } from './../src/app.setup.js';

// Deze tests gebruiken de echte database. Voer eerst `npx prisma db seed` uit.
describe('TECHSTORE API (e2e)', () => {
  let app: INestApplication<App>;

  beforeAll(async () => {
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = moduleFixture.createNestApplication();
    configureApp(app);
    await app.init();
  });

  afterAll(async () => {
    await app.close();
  });

  it('GET /health geeft status ok', () => {
    return request(app.getHttpServer())
      .get('/health')
      .expect(200)
      .expect({ status: 'ok' });
  });

  it('GET /products geeft een lijst met de Gaming Mouse', async () => {
    const response = await request(app.getHttpServer())
      .get('/products')
      .expect(200);

    expect(response.body[0].name).toBe('Gaming Mouse');
    expect(response.body[0].category).toBe('Muizen');
  });

  it('GET /products/99999 geeft 404', () => {
    return request(app.getHttpServer()).get('/products/99999').expect(404);
  });

  it('GET /products/abc geeft 400', () => {
    return request(app.getHttpServer()).get('/products/abc').expect(400);
  });

  it('GET /categories geeft zes categorieën', async () => {
    const response = await request(app.getHttpServer())
      .get('/categories')
      .expect(200);

    expect(response.body).toHaveLength(6);
  });

  it('POST /products weigert een negatieve prijs met 400', async () => {
    const response = await request(app.getHttpServer())
      .post('/products')
      .send({
        name: 'Fout product',
        priceInCents: -500,
        image: '/images/gaming-mouse.svg',
        stock: 1,
        categoryId: 1,
      })
      .expect(400);

    expect(response.body.message).toContain(
      'priceInCents must not be less than 0',
    );
  });

  it('POST /products weigert een onbekend veld met 400', () => {
    return request(app.getHttpServer())
      .post('/products')
      .send({
        name: 'Mousepad XL',
        priceInCents: 1999,
        image: '/images/gaming-mouse.svg',
        stock: 30,
        categoryId: 6,
        isAdmin: true,
      })
      .expect(400);
  });

  it('POST, PATCH en DELETE doorlopen de volledige levensloop van een product', async () => {
    const created = await request(app.getHttpServer())
      .post('/products')
      .send({
        name: 'Mousepad XL',
        priceInCents: 1999,
        image: '/images/gaming-mouse.svg',
        stock: 30,
        categoryId: 6,
      })
      .expect(201);

    const id: number = created.body.id;
    expect(created.body.category).toBe('Accessoires');

    const updated = await request(app.getHttpServer())
      .patch(`/products/${id}`)
      .send({ priceInCents: 1799 })
      .expect(200);

    expect(updated.body.priceInCents).toBe(1799);
    expect(updated.body.name).toBe('Mousepad XL');

    await request(app.getHttpServer()).delete(`/products/${id}`).expect(204);
    await request(app.getHttpServer()).get(`/products/${id}`).expect(404);
  });
});
