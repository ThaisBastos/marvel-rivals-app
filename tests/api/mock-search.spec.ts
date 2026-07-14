import { expect, test } from '@playwright/test';
import { MarvelApiMock } from '../../mocks/MarvelApiMock';

test.describe('Marvel Rivals API Mock - Busca', () => {
    let api: MarvelApiMock;

    test.beforeEach(() => {
        api = new MarvelApiMock();
    });

    test('BUS-01 - buscar herói por nome', async () => {
        const response = await api.buscarHeroi('Iron Man');

        expect(response.status).toBe(200);
        expect(response.body.heroes).toHaveLength(1);
        expect(response.body.heroes[0].name).toBe('Iron Man');
    });

    test('BUS-02 - buscar herói por trecho do nome', async () => {
        const response = await api.buscarHeroi('Black');

        expect(response.status).toBe(200);
        expect(response.body.heroes).toHaveLength(2);

        expect(
            response.body.heroes.every((hero) =>
                hero.name.includes('Black'),
            ),
        ).toBe(true);
    });

    test('BUS-03 - buscar herói inexistente', async () => {
        const response = await api.buscarHeroi(
            'Herói Que Não Existe',
        );

        expect(response.status).toBe(404);
        expect(response.body.heroes).toEqual([]);
    });

    test('BUS-04 - buscar com campo vazio', async () => {
        const response = await api.buscarHeroi('');

        expect(response.status).toBe(400);
        expect(response.body.heroes).toEqual([]);

        expect(
            'message' in response.body,
            'A resposta de erro deveria possuir uma mensagem',
        ).toBe(true);

        if ('message' in response.body) {
            expect(response.body.message).toBe(
                'Search query is required',
            );
        }
    });

    test('BUS-05 - buscar com caracteres especiais', async () => {
        const response = await api.buscarHeroi(
            '@#$%&*',
        );

        expect(response.status).toBe(404);
        expect(response.body.heroes).toEqual([]);
    });
});