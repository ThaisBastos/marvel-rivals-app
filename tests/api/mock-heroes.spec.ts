import { expect, test } from '@playwright/test';
import { MarvelApiMock } from '../../mocks/MarvelApiMock';

test.describe('Marvel Rivals API Mock - Heróis', () => {
    let api: MarvelApiMock;

    test.beforeEach(() => {
        api = new MarvelApiMock();
    });

    test('HERO-01 - listar heróis com sucesso', async () => {
        const response = await api.listarHerois();

        expect(response.status).toBe(200);
        expect(response.body.status).toBe('success');
        expect(response.body.heroes.length).toBeGreaterThan(0);
    });

    test('HERO-02 - validar estrutura da resposta', async () => {
        const response = await api.listarHerois();
        const primeiroHeroi = response.body.heroes[0];

        expect(response.body).toEqual(
            expect.objectContaining({
                status: expect.any(String),
                heroes: expect.any(Array),
            }),
        );

        expect(primeiroHeroi).toEqual(
            expect.objectContaining({
                id: expect.any(String),
                name: expect.any(String),
                alias: expect.any(String),
                role: expect.any(String),
                abilities: expect.any(Array),
                imageUrl: expect.any(String),
            }),
        );

        expect(primeiroHeroi.abilities[0]).toEqual(
            expect.objectContaining({
                ability_name: expect.any(String),
                cooldown: expect.any(Number),
                description: expect.any(String),
            }),
        );
    });

    test('HERO-03 - validar quantidade de registros retornados', async () => {
        const response = await api.listarHerois();

        expect(response.body.heroes).toHaveLength(3);
    });

    test('HERO-04 - validar comportamento sem resultados', async () => {
        const response = await api.listarHerois({
            semResultados: true,
        });

        expect(response.status).toBe(200);
        expect(response.body.status).toBe('success');
        expect(response.body.heroes).toEqual([]);
    });

    test('HERO-05 - avaliar tempo de resposta da API mock', async () => {
        const response = await api.listarHerois({
            delayMs: 150,
        });

        expect(response.status).toBe(200);
        expect(response.durationMs).toBeLessThan(1_000);
    });
});