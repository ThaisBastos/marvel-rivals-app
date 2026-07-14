import { expect, test } from '../../fixtures/api-test';
import { MarvelApiMock } from '../../mocks/MarvelApiMock';

test.describe('Marvel Rivals API Mock - Busca', () => {
    let api: MarvelApiMock;

    test.beforeEach(() => {
        api = new MarvelApiMock();
    });

    test('BUS-01 - buscar herói por nome', async ({ logger }) => {
        const consulta = 'Iron Man';

        logger.step('Buscando herói por nome completo', { consulta });

        const response = await api.buscarHeroi(consulta);

        logger.info('Resposta da busca por nome recebida', {
            status: response.status,
            durationMs: response.durationMs,
            quantidade: response.body.heroes.length,
        });

        expect(response.status).toBe(200);
        expect(response.body.heroes).toHaveLength(1);
        expect(response.body.heroes[0].name).toBe('Iron Man');

        logger.step('Busca por nome validada com sucesso');
    });

    test('BUS-02 - buscar herói por trecho do nome', async ({ logger }) => {
        const consulta = 'Black';

        logger.step('Buscando heróis por trecho do nome', { consulta });

        const response = await api.buscarHeroi(consulta);

        logger.info('Resposta da busca parcial recebida', {
            status: response.status,
            durationMs: response.durationMs,
            quantidade: response.body.heroes.length,
            nomes: response.body.heroes.map((hero) => hero.name),
        });

        expect(response.status).toBe(200);
        expect(response.body.heroes).toHaveLength(2);

        expect(
            response.body.heroes.every((hero) =>
                hero.name.includes('Black'),
            ),
        ).toBe(true);

        logger.step('Busca parcial validada com sucesso');
    });

    test('BUS-03 - buscar herói inexistente', async ({ logger }) => {
        const consulta = 'Herói Que Não Existe';

        logger.step('Buscando um herói inexistente', { consulta });

        const response = await api.buscarHeroi(consulta);

        logger.info('Resposta da busca inexistente recebida', {
            status: response.status,
            durationMs: response.durationMs,
            body: response.body,
        });

        expect(response.status).toBe(404);
        expect(response.body.heroes).toEqual([]);

        if ('message' in response.body) {
            logger.info('Mensagem de erro recebida', {
                message: response.body.message,
            });

            expect(response.body.message).toBe('Hero not found');
        }

        logger.step('Tratamento de herói inexistente validado');
    });

    test('BUS-04 - buscar com campo vazio', async ({ logger }) => {
        logger.step('Executando busca com campo vazio');

        const response = await api.buscarHeroi('');

        logger.info('Resposta para campo vazio recebida', {
            status: response.status,
            durationMs: response.durationMs,
            body: response.body,
        });

        expect(response.status).toBe(400);
        expect(response.body.heroes).toEqual([]);

        expect(
            'message' in response.body,
            'A resposta de erro deveria possuir uma mensagem',
        ).toBe(true);

        if ('message' in response.body) {
            logger.info('Mensagem de validação recebida', {
                message: response.body.message,
            });

            expect(response.body.message).toBe(
                'Search query is required',
            );
        }

        logger.step('Validação de campo vazio concluída');
    });

    test('BUS-05 - buscar com caracteres especiais', async ({ logger }) => {
        const consulta = '@#$%&*';

        logger.step('Executando busca com caracteres especiais', {
            consulta,
        });

        const response = await api.buscarHeroi(consulta);

        logger.info('Resposta da busca com caracteres especiais recebida', {
            status: response.status,
            durationMs: response.durationMs,
            body: response.body,
        });

        expect(response.status).toBe(404);
        expect(response.body.heroes).toEqual([]);

        if ('message' in response.body) {
            logger.info('Mensagem de erro recebida', {
                message: response.body.message,
            });
        }

        logger.step('Tratamento de caracteres especiais validado');
    });
});