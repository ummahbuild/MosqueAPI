import { describe, it } from 'node:test';
import assert from 'node:assert';
import request from 'supertest';
import app from '../src/app.js';

const base = '/api';

describe('Health & OpenAPI', () => {
  it('GET /health returns 200 and status ok', async () => {
    const res = await request(app).get('/health');
    assert.strictEqual(res.status, 200);
    assert.deepStrictEqual(res.body, { status: 'ok', service: 'mosque-api' });
  });

  it('GET /openapi.json returns 200 and OpenAPI spec (or 404 if spec not loaded)', async () => {
    const res = await request(app).get('/openapi.json');
    assert.ok(res.status === 200 || res.status === 404);
    if (res.status === 200) {
      assert.strictEqual(res.body.openapi, '3.0.3');
      assert.strictEqual(res.body.info?.title, 'Mosque.API');
      assert.ok(res.body.paths);
    }
  });
});

describe('Mosques', () => {
  it('GET /api/mosques returns 200 with data and meta', async () => {
    const res = await request(app).get(`${base}/mosques`);
    assert.strictEqual(res.status, 200);
    assert.ok(Array.isArray(res.body.data));
    assert.ok(res.body.meta);
    assert.strictEqual(res.body.meta.page, 1);
    assert.strictEqual(res.body.meta.perPage, 20);
  });

  it('GET /api/mosques/search returns 200', async () => {
    const res = await request(app).get(`${base}/mosques/search`).query({ q: 'london' });
    assert.strictEqual(res.status, 200);
    assert.ok(res.body.data !== undefined);
  });

  it('GET /api/mosques/nearby returns 200', async () => {
    const res = await request(app).get(`${base}/mosques/nearby`).query({ lat: 51.5, lng: -0.1 });
    assert.strictEqual(res.status, 200);
    assert.ok(res.body.data !== undefined);
  });

  it('GET /api/mosques/:id returns 200 and mosque shape', async () => {
    const res = await request(app).get(`${base}/mosques/m1`);
    assert.strictEqual(res.status, 200);
    assert.ok(res.body.data);
    assert.strictEqual(res.body.data.id, 'm1');
    assert.ok(res.body.data.name);
  });

  it('POST /api/mosques returns 201', async () => {
    const body = { name: 'Test Mosque', address: '1 High St', city: 'London', country: 'GB' };
    const res = await request(app).post(`${base}/mosques`).send(body);
    assert.strictEqual(res.status, 201);
    assert.ok(res.body.data);
    assert.strictEqual(res.body.data.name, body.name);
  });

  it('PUT /api/mosques/:id returns 200', async () => {
    const res = await request(app).put(`${base}/mosques/m1`).send({ name: 'Updated' });
    assert.strictEqual(res.status, 200);
    assert.strictEqual(res.body.data.id, 'm1');
  });

  it('DELETE /api/mosques/:id returns 204', async () => {
    const res = await request(app).delete(`${base}/mosques/m1`);
    assert.strictEqual(res.status, 204);
  });

  it('GET /api/mosques/not-found returns 404 with error shape', async () => {
    const res = await request(app).get(`${base}/mosques/not-found`);
    assert.strictEqual(res.status, 404);
    assert.ok(res.body.error);
    assert.strictEqual(res.body.error.code, 'not_found');
  });

  it('POST /api/mosques with missing required fields returns 400', async () => {
    const res = await request(app).post(`${base}/mosques`).send({ name: 'Only name' });
    assert.strictEqual(res.status, 400);
    assert.ok(res.body.error);
    assert.strictEqual(res.body.error.code, 'validation_error');
    assert.ok(Array.isArray(res.body.error.details));
  });

  it('POST /api/mosques with empty body returns 400', async () => {
    const res = await request(app).post(`${base}/mosques`).send({});
    assert.strictEqual(res.status, 400);
    assert.strictEqual(res.body.error.code, 'validation_error');
  });

  it('GET /api/mosques?page=2&perPage=5 returns meta with page and perPage', async () => {
    const res = await request(app).get(`${base}/mosques`).query({ page: 2, perPage: 5 });
    assert.strictEqual(res.status, 200);
    assert.strictEqual(res.body.meta.page, 2);
    assert.strictEqual(res.body.meta.perPage, 5);
  });
});

describe('Edge cases', () => {
  it('POST with invalid JSON returns 400', async () => {
    const res = await request(app)
      .post(`${base}/mosques`)
      .set('Content-Type', 'application/json')
      .send('not valid json');
    assert.strictEqual(res.status, 400);
    assert.ok(res.body.error);
    assert.strictEqual(res.body.error.code, 'bad_request');
  });
});

describe('Prayer times & nested', () => {
  it('GET /api/mosques/:id/prayer-times returns 200', async () => {
    const res = await request(app).get(`${base}/mosques/m1/prayer-times`);
    assert.strictEqual(res.status, 200);
    assert.ok(res.body.data !== undefined);
  });

  it('GET /api/mosques/:id/events returns 200', async () => {
    const res = await request(app).get(`${base}/mosques/m1/events`);
    assert.strictEqual(res.status, 200);
    assert.ok(Array.isArray(res.body.data));
  });

  it('GET /api/mosques/:id/capacity returns 200', async () => {
    const res = await request(app).get(`${base}/mosques/m1/capacity`);
    assert.strictEqual(res.status, 200);
    assert.ok(res.body.data !== undefined);
  });
});

describe('Imams', () => {
  it('GET /api/imams/:id returns 200', async () => {
    const res = await request(app).get(`${base}/imams/i1`);
    assert.strictEqual(res.status, 200);
    assert.ok(res.body.data);
    assert.strictEqual(res.body.data.id, 'i1');
  });
});

describe('Webhooks & analytics', () => {
  it('POST /api/webhooks/register returns 201', async () => {
    const res = await request(app).post(`${base}/webhooks/register`).send({ url: 'https://example.com/webhook' });
    assert.strictEqual(res.status, 201);
    assert.ok(res.body.data);
  });

  it('GET /api/analytics/regional returns 200', async () => {
    const res = await request(app).get(`${base}/analytics/regional`);
    assert.strictEqual(res.status, 200);
    assert.ok(res.body.data !== undefined);
  });
});
