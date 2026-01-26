const request = require('supertest');
const app = require('../index');

describe('API Endpoints', () => {
  it('should return properties list', async () => {
    const res = await request(app).get('/api/properties');
    expect(res.statusCode).toBe(200);
    expect(res.body.length).toBeGreaterThan(0);
  });

  it('should pass health check', async () => {
    const res = await request(app).get('/health');
    expect(res.statusCode).toBe(200);
  });
})