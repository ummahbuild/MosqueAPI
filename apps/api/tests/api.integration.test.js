import { describe, it, expect } from 'vitest';
import request from 'supertest';
import app from '../src/app.js';

const base = '/api';

describe('Health & OpenAPI', () => {
  it('GET /health returns 200 and status ok', async () => {
    const res = await request(app).get('/health');
    expect(res.status).toBe(200);
    expect(res.body).toEqual({ status: 'ok', service: 'mosque-api' });
  });

  it('GET /openapi.json returns 200 and OpenAPI spec', async () => {
    const res = await request(app).get('/openapi.json');
    expect(res.status).toBe(200);
    expect(res.body.openapi).toBe('3.0.3');
    expect(res.body.info.title).toBe('Mosque.API');
    expect(res.body.paths).toBeDefined();
  });
});

describe('Mosques', () => {
  it('GET /api/mosques returns 200 with data and meta', async () => {
    const res = await request(app).get(`${base}/mosques`);
    expect(res.status).toBe(200);
    expect(Array.isArray(res.body.data)).toBe(true);
    expect(res.body.meta).toBeDefined();
    expect(res.body.meta.page).toBe(1);
    expect(res.body.meta.perPage).toBe(20);
  });

  it('GET /api/mosques/search returns 200', async () => {
    const res = await request(app).get(`${base}/mosques/search`).query({ q: 'london' });
    expect(res.status).toBe(200);
    expect(res.body.data).toBeDefined();
  });

  it('GET /api/mosques/nearby returns 200 with lat/lng', async () => {
    const res = await request(app).get(`${base}/mosques/nearby`).query({ lat: 51.5, lng: -0.1 });
    expect(res.status).toBe(200);
    expect(res.body.data).toBeDefined();
  });

  it('GET /api/mosques/filter returns 200', async () => {
    const res = await request(app).get(`${base}/mosques/filter`);
    expect(res.status).toBe(200);
    expect(res.body.data).toBeDefined();
  });

  it('GET /api/mosques/:id returns 200 and mosque shape', async () => {
    const res = await request(app).get(`${base}/mosques/m1`);
    expect(res.status).toBe(200);
    expect(res.body.data).toBeDefined();
    expect(res.body.data.id).toBe('m1');
    expect(res.body.data.name).toBeDefined();
  });

  it('POST /api/mosques returns 201 with created data', async () => {
    const body = { name: 'Test Mosque', address: '1 High St', city: 'London', country: 'GB' };
    const res = await request(app).post(`${base}/mosques`).send(body);
    expect(res.status).toBe(201);
    expect(res.body.data).toBeDefined();
    expect(res.body.data.name).toBe(body.name);
  });

  it('PUT /api/mosques/:id returns 200', async () => {
    const res = await request(app).put(`${base}/mosques/m1`).send({ name: 'Updated' });
    expect(res.status).toBe(200);
    expect(res.body.data.id).toBe('m1');
  });

  it('DELETE /api/mosques/:id returns 204', async () => {
    const res = await request(app).delete(`${base}/mosques/m1`);
    expect(res.status).toBe(204);
  });
});

describe('Prayer times', () => {
  it('GET /api/mosques/:id/prayer-times returns 200', async () => {
    const res = await request(app).get(`${base}/mosques/m1/prayer-times`);
    expect(res.status).toBe(200);
    expect(res.body.data).toBeDefined();
  });

  it('GET /api/mosques/:id/jamaat-times returns 200', async () => {
    const res = await request(app).get(`${base}/mosques/m1/jamaat-times`);
    expect(res.status).toBe(200);
  });
});

describe('Events, capacity, reviews', () => {
  it('GET /api/mosques/:id/events returns 200', async () => {
    const res = await request(app).get(`${base}/mosques/m1/events`);
    expect(res.status).toBe(200);
    expect(Array.isArray(res.body.data)).toBe(true);
  });

  it('GET /api/mosques/:id/capacity returns 200', async () => {
    const res = await request(app).get(`${base}/mosques/m1/capacity`);
    expect(res.status).toBe(200);
    expect(res.body.data).toBeDefined();
  });

  it('GET /api/mosques/:id/reviews returns 200', async () => {
    const res = await request(app).get(`${base}/mosques/m1/reviews`);
    expect(res.status).toBe(200);
    expect(res.body.data).toBeDefined();
  });
});

describe('Imams', () => {
  it('GET /api/mosques/:id/imams returns 200', async () => {
    const res = await request(app).get(`${base}/mosques/m1/imams`);
    expect(res.status).toBe(200);
    expect(Array.isArray(res.body.data)).toBe(true);
  });

  it('GET /api/imams/:id returns 200', async () => {
    const res = await request(app).get(`${base}/imams/i1`);
    expect(res.status).toBe(200);
    expect(res.body.data).toBeDefined();
    expect(res.body.data.id).toBe('i1');
  });
});

describe('Webhooks', () => {
  it('POST /api/webhooks/register returns 201', async () => {
    const res = await request(app).post(`${base}/webhooks/register`).send({ url: 'https://example.com/webhook' });
    expect(res.status).toBe(201);
    expect(res.body.data).toBeDefined();
  });

  it('DELETE /api/webhooks/:id returns 204', async () => {
    const res = await request(app).delete(`${base}/webhooks/wh1`);
    expect(res.status).toBe(204);
  });
});

describe('Users & analytics', () => {
  it('GET /api/users/:userId/subscriptions returns 200', async () => {
    const res = await request(app).get(`${base}/users/u1/subscriptions`);
    expect(res.status).toBe(200);
    expect(res.body.subscriptions).toBeDefined();
  });

  it('GET /api/analytics/regional returns 200', async () => {
    const res = await request(app).get(`${base}/analytics/regional`);
    expect(res.status).toBe(200);
    expect(res.body.data).toBeDefined();
  });
});
