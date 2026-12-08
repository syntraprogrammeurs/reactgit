import 'dotenv/config';
import { INestApplication } from '@nestjs/common';
import { Test, TestingModule } from '@nestjs/testing';
import request from 'supertest';
import { App } from 'supertest/types.js';
import { AppModule } from './../src/app.module.js';

describe('TECHSTORE API (e2e)', () => {
  let app: INestApplication<App>;

  beforeEach(async () => {
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = moduleFixture.createNestApplication();
    await app.init();
  });

  afterEach(async () => {
    await app.close();
  });

  it('GET /health geeft status ok', () => {
    return request(app.getHttpServer())
      .get('/health')
      .expect(200)
      .expect({ status: 'ok' });
  });

  it('GET /products geeft zes producten', async () => {
    const response = await request(app.getHttpServer())
      .get('/products')
      .expect(200);

    expect(response.body).toHaveLength(6);
  });

  it('GET /products/1 geeft de Gaming Mouse', async () => {
    const response = await request(app.getHttpServer())
      .get('/products/1')
      .expect(200);

    expect(response.body.name).toBe('Gaming Mouse');
  });

  it('GET /products/99 geeft 404', () => {
    return request(app.getHttpServer()).get('/products/99').expect(404);
  });

  it('GET /products/abc geeft 400', () => {
    return request(app.getHttpServer()).get('/products/abc').expect(400);
  });
});
