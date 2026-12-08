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
  let adminToken: string;
  let customerToken: string;

  const newProduct = {
    name: 'Mousepad XL',
    priceInCents: 1999,
    image: '/images/gaming-mouse.svg',
    stock: 30,
    categoryId: 6,
  };

  async function login(email: string, password: string): Promise<string> {
    const response = await request(app.getHttpServer())
      .post('/auth/login')
      .send({ email, password })
      .expect(200);

    return response.body.accessToken;
  }

  beforeAll(async () => {
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = moduleFixture.createNestApplication();
    configureApp(app);
    await app.init();

    adminToken = await login('admin@techstore.test', 'Admin123!');
    customerToken = await login('emma@voorbeeld.be', 'Emma1234!');
  });

  afterAll(async () => {
    await app.close();
  });

  describe('producten lezen', () => {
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
  });

  describe('authenticatie', () => {
    it('POST /auth/login weigert een fout wachtwoord met 401', () => {
      return request(app.getHttpServer())
        .post('/auth/login')
        .send({ email: 'admin@techstore.test', password: 'fout-wachtwoord' })
        .expect(401);
    });

    it('POST /auth/login geeft nooit een wachtwoord of hash terug', async () => {
      const response = await request(app.getHttpServer())
        .post('/auth/login')
        .send({ email: 'emma@voorbeeld.be', password: 'Emma1234!' })
        .expect(200);

      expect(response.body.user).toEqual({
        id: expect.any(Number),
        email: 'emma@voorbeeld.be',
        fullName: 'Emma Peeters',
        role: 'customer',
      });
    });

    it('POST /auth/register maakt een klant aan en weigert hetzelfde e-mailadres daarna met 409', async () => {
      const email = `test-${Date.now()}@voorbeeld.be`;
      const body = { email, fullName: 'Test Gebruiker', password: 'Test1234!' };

      const response = await request(app.getHttpServer())
        .post('/auth/register')
        .send(body)
        .expect(201);

      expect(response.body.user.role).toBe('customer');

      await request(app.getHttpServer())
        .post('/auth/register')
        .send(body)
        .expect(409);
    });

    it('POST /auth/register weigert een te kort wachtwoord met 400', () => {
      return request(app.getHttpServer())
        .post('/auth/register')
        .send({ email: 'kort@voorbeeld.be', fullName: 'Kort', password: '123' })
        .expect(400);
    });

    it('GET /auth/me geeft 401 zonder token en de gebruiker met token', async () => {
      await request(app.getHttpServer()).get('/auth/me').expect(401);

      const response = await request(app.getHttpServer())
        .get('/auth/me')
        .set('Authorization', `Bearer ${adminToken}`)
        .expect(200);

      expect(response.body.role).toBe('admin');
    });

    it('GET /auth/me weigert een vervalst token met 401', () => {
      return request(app.getHttpServer())
        .get('/auth/me')
        .set('Authorization', `Bearer ${adminToken}vervalst`)
        .expect(401);
    });
  });

  describe('producten beheren', () => {
    it('POST /products geeft 401 zonder token', () => {
      return request(app.getHttpServer())
        .post('/products')
        .send(newProduct)
        .expect(401);
    });

    it('POST /products geeft 403 voor een klant', () => {
      return request(app.getHttpServer())
        .post('/products')
        .set('Authorization', `Bearer ${customerToken}`)
        .send(newProduct)
        .expect(403);
    });

    it('POST /products weigert een negatieve prijs met 400', async () => {
      const response = await request(app.getHttpServer())
        .post('/products')
        .set('Authorization', `Bearer ${adminToken}`)
        .send({ ...newProduct, priceInCents: -500 })
        .expect(400);

      expect(response.body.message).toContain(
        'priceInCents must not be less than 0',
      );
    });

    it('POST /products weigert een onbekend veld met 400', () => {
      return request(app.getHttpServer())
        .post('/products')
        .set('Authorization', `Bearer ${adminToken}`)
        .send({ ...newProduct, isAdmin: true })
        .expect(400);
    });

    it('een admin doorloopt de volledige levensloop van een product', async () => {
      const created = await request(app.getHttpServer())
        .post('/products')
        .set('Authorization', `Bearer ${adminToken}`)
        .send(newProduct)
        .expect(201);

      const id: number = created.body.id;
      expect(created.body.category).toBe('Accessoires');

      const updated = await request(app.getHttpServer())
        .patch(`/products/${id}`)
        .set('Authorization', `Bearer ${adminToken}`)
        .send({ priceInCents: 1799 })
        .expect(200);

      expect(updated.body.priceInCents).toBe(1799);

      await request(app.getHttpServer())
        .delete(`/products/${id}`)
        .set('Authorization', `Bearer ${adminToken}`)
        .expect(204);
      await request(app.getHttpServer()).get(`/products/${id}`).expect(404);
    });
  });

  describe('bestellingen', () => {
    const address = {
      fullName: 'Emma Peeters',
      street: 'Marktstraat 1',
      postalCode: '8820',
      city: 'Torhout',
    };

    it('POST /orders geeft 401 zonder token', () => {
      return request(app.getHttpServer())
        .post('/orders')
        .send({ ...address, items: [{ productId: 1, quantity: 1 }] })
        .expect(401);
    });

    it('POST /orders berekent het totaal zelf en verlaagt de voorraad', async () => {
      const before = await request(app.getHttpServer()).get('/products/6');

      const response = await request(app.getHttpServer())
        .post('/orders')
        .set('Authorization', `Bearer ${customerToken}`)
        .send({
          ...address,
          items: [
            { productId: 1, quantity: 2 },
            { productId: 6, quantity: 1 },
          ],
        })
        .expect(201);

      // 2 x 4999 + 1 x 3499
      expect(response.body.totalInCents).toBe(13497);
      expect(response.body.items).toHaveLength(2);

      const after = await request(app.getHttpServer()).get('/products/6');
      expect(after.body.stock).toBe(before.body.stock - 1);
    });

    it('POST /orders weigert een meegestuurde prijs met 400', () => {
      return request(app.getHttpServer())
        .post('/orders')
        .set('Authorization', `Bearer ${customerToken}`)
        .send({
          ...address,
          items: [{ productId: 5, quantity: 1, unitPriceInCents: 1 }],
        })
        .expect(400);
    });

    it('POST /orders weigert met 409 wanneer de voorraad te klein is en bewaart dan niets', async () => {
      const before = await request(app.getHttpServer()).get('/products/2');

      await request(app.getHttpServer())
        .post('/orders')
        .set('Authorization', `Bearer ${customerToken}`)
        .send({
          ...address,
          items: [
            { productId: 2, quantity: 1 },
            { productId: 3, quantity: 1 },
          ],
        })
        .expect(409);

      // Product 3 is uitverkocht. De voorraad van product 2 mag niet gedaald zijn.
      const after = await request(app.getHttpServer()).get('/products/2');
      expect(after.body.stock).toBe(before.body.stock);
    });

    it('GET /orders/mine toont alleen de eigen bestellingen', async () => {
      const mine = await request(app.getHttpServer())
        .get('/orders/mine')
        .set('Authorization', `Bearer ${customerToken}`)
        .expect(200);

      expect(mine.body.length).toBeGreaterThan(0);
      expect(mine.body[0].items[0].productName).toBeDefined();

      const adminOrders = await request(app.getHttpServer())
        .get('/orders/mine')
        .set('Authorization', `Bearer ${adminToken}`)
        .expect(200);

      expect(adminOrders.body).toHaveLength(0);
    });
  });

  describe('beveiliging', () => {
    it('zet beveiligingsheaders op elke response', async () => {
      const response = await request(app.getHttpServer()).get('/health');

      expect(response.headers['x-content-type-options']).toBe('nosniff');
      expect(response.headers['x-powered-by']).toBeUndefined();
    });

    it('weigert een poging tot SQL-injection bij het aanmelden', () => {
      return request(app.getHttpServer())
        .post('/auth/login')
        .send({ email: "' OR 1=1 --", password: "' OR '1'='1" })
        .expect(400);
    });

    it('behandelt SQL in een geldig e-mailveld als gewone tekst', () => {
      return request(app.getHttpServer())
        .post('/auth/login')
        .send({ email: 'a@b.be', password: "x' OR '1'='1" })
        .expect(401);
    });

    it('laat een klant zijn rol niet zelf kiezen bij het registreren', () => {
      return request(app.getHttpServer())
        .post('/auth/register')
        .send({
          email: `hacker-${Date.now()}@voorbeeld.be`,
          fullName: 'Hacker',
          password: 'Hacker123!',
          role: 'admin',
        })
        .expect(400);
    });
  });
});
