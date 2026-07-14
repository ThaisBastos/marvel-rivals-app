import { test, expect } from '@playwright/test';
import dotenv from 'dotenv';

dotenv.config();

const apiUrl = process.env.MARVEL_RIVALS_API_URL;
const apiKey = process.env.MARVEL_RIVALS_API_KEY;

test.describe('Marvel Rivals API - Heróis', () => {
    test('HERO-01 - deve listar heróis com sucesso', async ({ request }) => {
        expect(apiUrl, 'MARVEL_RIVALS_API_URL não foi configurada').toBeTruthy();
        expect(apiKey, 'MARVEL_RIVALS_API_KEY não foi configurada').toBeTruthy();

        const response = await request.get(`${apiUrl}/api/v1/heroes`, {
            headers: {
                'x-api-key': apiKey!,
            },
        });

        expect(response.status()).toBe(200);

        const body = await response.json();

        expect(body).toBeTruthy();
        expect(Array.isArray(body)).toBe(true);
        expect(body.length).toBeGreaterThan(0);
    });
});