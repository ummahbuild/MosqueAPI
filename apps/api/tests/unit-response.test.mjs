import { describe, it } from 'node:test';
import assert from 'node:assert';
import request from 'supertest';
import app from '../src/app.js';

describe('Response shape', () => {
  it('list mosques has data and meta with page, perPage, total', async () => {
    const res = await request(app).get('/api/mosques');
    assert.ok(res.body.data !== undefined);
    assert.ok(res.body.meta !== undefined);
    assert.ok('page' in res.body.meta);
    assert.ok('perPage' in res.body.meta);
    assert.ok('total' in res.body.meta);
  });

  it('single mosque has data.id and data.name', async () => {
    const res = await request(app).get('/api/mosques/xyz');
    assert.strictEqual(res.body.data.id, 'xyz');
    assert.ok(res.body.data.name);
  });

  it('donation-info has data.methods array', async () => {
    const res = await request(app).get('/api/mosques/m1/donation-info');
    assert.strictEqual(res.status, 200);
    assert.ok(Array.isArray(res.body.data.methods));
  });

  it('error response has error.code and error.message', async () => {
    const res = await request(app).get('/api/mosques/not-found');
    assert.ok(res.body.error);
    assert.ok(res.body.error.code);
    assert.ok(res.body.error.message);
  });
});
