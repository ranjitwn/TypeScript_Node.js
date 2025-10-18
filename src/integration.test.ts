import request from 'supertest';
import express, { Express, Request, Response } from 'express';

const app: Express = express();
app.get('/user', (req: Request, res: Response) =>
  res.status(200).json({ name: 'John Doe' }),
);

// Integration test
describe('GET /user', () => {
  it('responds with json', async () => {
    await request(app)
      .get('/user')
      .expect('Content-Type', /json/)
      .expect(200, { name: 'John Doe' });
  });
});