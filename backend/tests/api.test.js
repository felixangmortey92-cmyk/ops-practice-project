const request = require('supertest');
const app = require('../index');

describe('GET /api/properties', () => {
  it('should return an array of properties', async () => {
    const res = await request(app).get('/api/properties');
    expect(res.statusCode).toBe(200);
    expect(Array.isArray(res.body)).toBe(true);
  });
});