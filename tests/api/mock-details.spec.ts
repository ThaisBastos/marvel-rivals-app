import { expect, test } from '../../fixtures/api-test';
import { MarvelApiMock } from '../../mocks/MarvelApiMock';

test.describe('Marvel Rivals API Mock - Detalhe', () => {
    let api: MarvelApiMock;

    test.beforeEach(() => {
        api = new MarvelApiMock();
    });

    test('DET-01 - exibir detalhe do herói', async ({ logger }) => {
        const consulta = 'Iron Man';

        logger.step('Consultando o detalhe do herói', { consulta });

        const response = await api.obterDetalhe(consulta);

        logger.info('Resposta do detalhe recebida', {
            status: response.status,
            durationMs: response.durationMs,
            possuiAbilities: 'abilities' in response.body,
        });

        expect(response.status).toBe(200);
        expect(response.body).toEqual(
            expect.objectContaining({
                id: 'hero_001',
                name: 'Iron Man',
                real_name: 'Tony Stark',
            }),
        );

        logger.step('Detalhe básico do herói validado com sucesso');
    });

    test('DET-02 - validar atributos retornados', async ({ logger }) => {
        const consulta = 'hero_001';

        logger.step('Consultando o herói para validar seus atributos', {
            consulta,
        });

        const response = await api.obterDetalhe(consulta);

        logger.info('Resposta recebida para validação de atributos', {
            status: response.status,
            durationMs: response.durationMs,
        });

        expect(response.status).toBe(200);

        if ('abilities' in response.body) {
            logger.info('Atributos principais encontrados', {
                role: response.body.role,
                attackType: response.body.attack_type,
                quantidadeTimes: response.body.team.length,
                quantidadeHabilidades: response.body.abilities.length,
            });

            expect(response.body.role).toBeTruthy();
            expect(response.body.attack_type).toBeTruthy();
            expect(response.body.team).toEqual(expect.any(Array));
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

        logger.step('Atributos do detalhe validados com sucesso');
    });

    test('DET-03 - validar tratamento de herói inexistente', async ({ logger }) => {
        const consulta = 'Herói Inexistente';

        logger.step('Consultando um herói inexistente', { consulta });

        const response = await api.obterDetalhe(consulta);

        logger.info('Resposta recebida para herói inexistente', {
            status: response.status,
            body: response.body,
        });

        expect(response.status).toBe(404);
        expect(response.body).toEqual({
            status: 'error',
            message: 'Hero not found',
        });

        logger.step('Tratamento de herói inexistente validado');
    });

    test('DET-04 - validar tratamento de campos nulos', async ({ logger }) => {
        const consulta = 'Iron Man';

        logger.step('Consultando detalhe com campos nulos simulados', {
            consulta,
        });

        const response = await api.obterDetalhe(consulta, {
            camposNulos: true,
        });

        logger.info('Resposta recebida com campos nulos', {
            status: response.status,
            durationMs: response.durationMs,
        });

        expect(response.status).toBe(200);

        if ('abilities' in response.body) {
            logger.info('Campos nulos retornados', {
                realName: response.body.real_name,
                bio: response.body.bio,
                lore: response.body.lore,
                transformationId:
                    response.body.abilities[0].transformation_id,
            });

            expect(response.body.real_name).toBeNull();
            expect(response.body.bio).toBeNull();
            expect(response.body.lore).toBeNull();
            expect(
                response.body.abilities[0].transformation_id,
            ).toBeNull();
        }

        logger.step('Tratamento de campos nulos validado');
    });

    test('DET-05 - validar estrutura da resposta', async ({ logger }) => {
        const consulta = 'Iron Man';

        logger.step('Consultando detalhe para validar o contrato completo', {
            consulta,
        });

        const response = await api.obterDetalhe(consulta);

        logger.info('Resposta recebida para validação de contrato', {
            status: response.status,
            durationMs: response.durationMs,
            camposRetornados: Object.keys(response.body),
        });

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

        logger.step('Estrutura completa do detalhe validada');
    });
});