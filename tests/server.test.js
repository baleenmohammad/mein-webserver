const request = require('supertest');
const app = require('../src/server');

describe('API Endpunkte Testen', () => {

    test('GET /api/nachrichten sollte ein Array zurückgeben', async () => {
        const res = await request(app).get('/api/nachrichten');
        expect(res.statusCode).toEqual(200);
        expect(Array.isArray(res.body)).toBeTruthy();
    });

    test('POST /api/nachrichten sollte eine Nachricht erfolgreich anlegen', async () => {
        const neueNachricht = { name: 'TestUser', text: 'Hallo Test' };

        const res = await request(app)
            .post('/api/nachrichten')
            .send(neueNachricht);

        expect(res.statusCode).toEqual(200);
        expect(res.body.success).toBe(true);
    });

    test('POST /api/nachrichten sollte bei fehlendem Text Fehler 400 liefern', async () => {
        const fehlerhafteDaten = { name: 'TestUser' };

        const res = await request(app)
            .post('/api/nachrichten')
            .send(fehlerhafteDaten);

        expect(res.statusCode).toEqual(400);
    });

});
