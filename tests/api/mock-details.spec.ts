import { expect, test } from '@playwright/test';
import { MarvelApiMock } from '../../mocks/MarvelApiMock';

test.describe('Marvel Rivals API Mock - Detalhe', () => {
    let api: MarvelApiMock;

    test.beforeEach(() => {
        api = new MarvelApiMock();
    });

    test('DET-01 - exibir detalhe do herói', async () => {
        const response = await api.obterDetalhe('Iron Man');

        expect(response.status).toBe(200);
        expect(response.body).toEqual(
            expect.objectContaining({
                id: 'hero_001',
                name: 'Iron Man',
                real_name: 'Tony Stark',
            }),
        );
    });

    test('DET-02 - validar atributos retornados', async () => {
        const response = await api.obterDetalhe('hero_001');

        expect(response.status).toBe(200);

        if ('abilities' in response.body) {
            expect(response.body.role).toBeTruthy();
            expect(response.body.attack_type).toBeTruthy();
            expect(response.body.team).toEqual(
                expect.any(Array),
            );
            expect(response.body.abilities.length).toBeGreaterThan(0);

            expect(response.body.abilities[0]).toEqual(
                expect.objectContaining({
                    id: expect.any(Number),
                    name: expect.any(String),
                    type: expect.any(String),
                    description: expect.any(String),
                    additional_fields: expect.any(Object),
                }),
            );
        }
    });

    test('DET-03 - validar tratamento de herói inexistente', async () => {
        const response = await api.obterDetalhe(
            'Herói Inexistente',
        );

        expect(response.status).toBe(404);

        expect(response.body).toEqual({
            status: 'error',
            message: 'Hero not found',
        });
    });

    test('DET-04 - validar tratamento de campos nulos', async () => {
        const response = await api.obterDetalhe(
            'Iron Man',
            {
                camposNulos: true,
            },
        );

        expect(response.status).toBe(200);

        if ('abilities' in response.body) {
            expect(response.body.real_name).toBeNull();
            expect(response.body.bio).toBeNull();
            expect(response.body.lore).toBeNull();

            expect(
                response.body.abilities[0]
                    .transformation_id,
            ).toBeNull();
        }
    });

    test('DET-05 - validar estrutura da resposta', async () => {
        const response = await api.obterDetalhe('Iron Man');

        expect(response.status).toBe(200);

        expect(response.body).toEqual(
            expect.objectContaining({
                id: expect.any(String),
                name: expect.any(String),
                imageUrl: expect.any(String),
                role: expect.any(String),
                attack_type: expect.any(String),
                team: expect.any(Array),
                difficulty: expect.any(String),
                transformations: expect.any(Array),
                costumes: expect.any(Array),
                abilities: expect.any(Array),
                badges: expect.any(Object),
                ko: expect.any(Object),
                story_card: expect.any(String),
                hero_card: expect.any(String),
                lore_card: expect.any(String),
            }),
        );
    });
});