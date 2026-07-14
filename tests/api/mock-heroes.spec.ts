import { expect, test } from '../../fixtures/api-test';
import { MarvelApiMock } from '../../mocks/MarvelApiMock';

test.describe('Marvel Rivals API Mock - Heróis', () => {
    let api: MarvelApiMock;

    test.beforeEach(() => {
        api = new MarvelApiMock();
    });

    test('HERO-01 - listar heróis com sucesso', async ({ logger }) => {
        logger.step('Solicitando a listagem mockada de heróis');

        const response = await api.listarHerois();

        logger.info('Resposta da listagem recebida', {
            status: response.status,
            durationMs: response.durationMs,
            quantidade: response.body.heroes.length,
        });

        expect(response.status).toBe(200);
        expect(response.body.status).toBe('success');
        expect(response.body.heroes.length).toBeGreaterThan(0);

        logger.step('Listagem de heróis validada com sucesso');
    });

    test('HERO-02 - validar estrutura da resposta', async ({ logger }) => {
        logger.step('Solicitando listagem para validação do contrato');

        const response = await api.listarHerois();
        const primeiroHeroi = response.body.heroes[0];

        logger.info('Estrutura da resposta recebida', {
            status: response.status,
            camposRaiz: Object.keys(response.body),
            camposPrimeiroHeroi: primeiroHeroi
                ? Object.keys(primeiroHeroi)
                : [],
        });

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

        logger.step('Contrato da listagem validado com sucesso');
    });

    test('HERO-03 - validar quantidade de registros retornados', async ({ logger }) => {
        const quantidadeEsperada = 3;

        logger.step('Solicitando listagem para validar a quantidade', {
            quantidadeEsperada,
        });

        const response = await api.listarHerois();

        logger.info('Quantidade de heróis retornada', {
            quantidadeRecebida: response.body.heroes.length,
            quantidadeEsperada,
        });

        expect(response.body.heroes).toHaveLength(quantidadeEsperada);

        logger.step('Quantidade de registros validada');
    });

    test('HERO-04 - validar comportamento sem resultados', async ({ logger }) => {
        logger.step('Solicitando listagem vazia simulada');

        const response = await api.listarHerois({
            semResultados: true,
        });

        logger.info('Resposta da listagem vazia recebida', {
            status: response.status,
            durationMs: response.durationMs,
            quantidade: response.body.heroes.length,
        });

        expect(response.status).toBe(200);
        expect(response.body.status).toBe('success');
        expect(response.body.heroes).toEqual([]);

        logger.step('Comportamento sem resultados validado');
    });

    test('HERO-05 - avaliar tempo de resposta da API mock', async ({ logger }) => {
        const delaySimuladoMs = 150;
        const limiteMs = 1_000;

        logger.step('Executando listagem com atraso controlado', {
            delaySimuladoMs,
            limiteMs,
        });

        const response = await api.listarHerois({
            delayMs: delaySimuladoMs,
        });

        logger.info('Tempo de resposta medido', {
            status: response.status,
            durationMs: response.durationMs,
            limiteMs,
        });

        if (response.durationMs >= limiteMs) {
            logger.warn('Tempo de resposta acima do limite esperado', {
                durationMs: response.durationMs,
                limiteMs,
            });
        }

        expect(response.status).toBe(200);
        expect(response.durationMs).toBeLessThan(limiteMs);

        logger.step('Tempo de resposta do mock validado');
    });
});