process.env.NODE_ENV = 'test';

const request = require('supertest');
const app = require('./easygo'); // import your actual file

describe('GET /easygo', () => {
    it('should return 200 OK', async () => {
        const res = await request(app).get('/easygo');
        expect(res.statusCode).toBe(200);
        expect(res.body).toHaveProperty('message', 'Testing route success');
    });
});
