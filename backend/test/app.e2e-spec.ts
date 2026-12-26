import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication } from '@nestjs/common';
import request from 'supertest';
import { App } from 'supertest/types';
import { AppModule } from './../src/app.module';

describe('Books API (e2e)', () => {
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

  it('GET /items returns empty array initially', () => {
    return request(app.getHttpServer())
      .get('/items')
      .expect(200)
      .expect([]);
  });

  it('POST /items creates a book and GET /items returns it', async () => {
    const createRes = await request(app.getHttpServer())
      .post('/items')
      .send({ title: '  Мастер и Маргарита  ', author: '  М. А. Булгаков  ' })
      .expect(201);

    expect(createRes.body).toEqual({
      id: 1,
      title: 'Мастер и Маргарита',
      author: 'М. А. Булгаков',
    });

    const listRes = await request(app.getHttpServer())
      .get('/items')
      .expect(200);

    expect(listRes.body).toHaveLength(1);
    expect(listRes.body[0]).toEqual(createRes.body);
  });

  it('POST /items rejects empty or whitespace-only fields and keeps list unchanged', async () => {
    await request(app.getHttpServer())
      .post('/items')
      .send({ title: '', author: 'Автор' })
      .expect(400);

    await request(app.getHttpServer())
      .post('/items')
      .send({ title: 'Книга', author: '' })
      .expect(400);

    await request(app.getHttpServer())
      .post('/items')
      .send({ title: '   ', author: 'Автор' })
      .expect(400);

    await request(app.getHttpServer())
      .post('/items')
      .send({ title: 'Книга', author: '   ' })
      .expect(400);

    await request(app.getHttpServer())
      .get('/items')
      .expect(200)
      .expect([]);
  });

  it('POST /items rejects duplicate book with 400', async () => {
    await request(app.getHttpServer())
      .post('/items')
      .send({ title: 'Дюна', author: 'Фрэнк Герберт' })
      .expect(201);

    await request(app.getHttpServer())
      .post('/items')
      .send({ title: 'дюна', author: 'фрэнк герберт' })
      .expect(400);
  });
});
