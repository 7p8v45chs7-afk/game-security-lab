const request = require('supertest');

const app = require('./server');



describe('Health Check API', () => {

  test('GET /health returns HTTP 200', async () => {

    const response = await request(app).get('/health');



    expect(response.statusCode).toBe(200);

  });



  test('GET /health returns correct JSON', async () => {

    const response = await request(app).get('/health');



    expect(response.body).toEqual({

      status: 'ok',

      service: 'game-security-api',

      lab: 'lab02'

    });

  });

});
