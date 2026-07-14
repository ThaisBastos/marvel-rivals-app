import { expect, test } from '../../fixtures/test';
import { HeroesPage } from '../../pages/HeroesPage';

test.describe('Marvel Rivals Heroes - Listagem', () => {
    test.describe.configure({
        timeout: 90_000,
    });

    test.beforeEach(async ({ page, logger }) => {
        const heroesPage = new HeroesPage(page);

        logger.step('Acessando o portal de heróis');
        await heroesPage.acessar();

        logger.step('Abrindo a lista de heróis');
        await heroesPage.abrirListaDeHerois();

        logger.info('Lista de heróis aberta', {
            url: page.url(),
        });
    });

    test('UI-02 - deve exibir a lista de heróis', async ({ page, logger }) => {
        const heroesPage = new HeroesPage(page);

        logger.step('Validando a exibição do modal de heróis');
        await expect(heroesPage.heroesModal).toBeVisible();

        const quantidade = await heroesPage.quantidadeDeHerois();

        logger.info('Quantidade de heróis encontrada', {
            quantidade,
        });

        expect(quantidade).toBeGreaterThan(0);
    });

    test('UI-03 - deve navegar para o detalhe', async ({ page, logger }) => {
        const heroesPage = new HeroesPage(page);
        const indiceSelecionado = 1;

        logger.step('Selecionando herói da lista', {
            indiceSelecionado,
        });

        const selecionado =
            await heroesPage.selecionarHeroiPorIndice(indiceSelecionado);

        logger.info('Herói selecionado', selecionado);

        logger.step('Validando a URL do herói selecionado');
        await heroesPage.validarUrlDoHeroiSelecionado(
            selecionado.heroId,
            selecionado.dataIndex,
        );

        await expect(page.locator('.hero-name')).toBeVisible();

        logger.info('Detalhe do herói exibido corretamente', {
            url: page.url(),
        });
    });

    test('UI-05 - deve renderizar imagens', async ({ page, logger }) => {
        const heroesPage = new HeroesPage(page);

        logger.step('Validando o carregamento das imagens da listagem');
        await heroesPage.validarImagensCarregadas();

        logger.info('Imagens da listagem carregadas corretamente');
    });

    test('UI-LIST-04 - identificadores válidos e índices sequenciais', async ({
        page,
        logger,
    }) => {
        const heroesPage = new HeroesPage(page);

        logger.step('Validando identificadores e índices dos heróis');
        await heroesPage.validarEstruturaDosHerois();

        logger.info('Identificadores e índices validados com sucesso');
    });

    test('UI-LIST-06 - não deve possuir IDs duplicados', async ({
        page,
        logger,
    }) => {
        const heroesPage = new HeroesPage(page);

        logger.step('Coletando IDs dos heróis');
        const ids = await heroesPage.obterIdsDosHerois();
        const quantidadeIdsUnicos = new Set(ids).size;

        logger.info('Resultado da análise de IDs', {
            quantidadeTotal: ids.length,
            quantidadeUnicos: quantidadeIdsUnicos,
        });

        expect(quantidadeIdsUnicos).toBe(ids.length);
    });

    test('UI-LIST-10 - deve selecionar um herói no meio', async ({
        page,
        logger,
    }) => {
        const heroesPage = new HeroesPage(page);
        const quantidade = await heroesPage.quantidadeDeHerois();
        const indiceMeio = Math.floor(quantidade / 2);

        logger.step('Selecionando um herói no meio da lista', {
            quantidade,
            indiceMeio,
        });

        await heroesPage.selecionarHeroiPorIndice(indiceMeio);
        await expect(page.locator('.hero-name')).toBeVisible();

        logger.info('Herói intermediário selecionado com sucesso', {
            url: page.url(),
        });
    });

    test('UI-LIST-11 - deve selecionar o último herói', async ({
        page,
        logger,
    }) => {
        const heroesPage = new HeroesPage(page);
        const quantidade = await heroesPage.quantidadeDeHerois();
        const ultimoIndice = quantidade - 1;

        logger.step('Selecionando o último herói da lista', {
            quantidade,
            ultimoIndice,
        });

        await heroesPage.selecionarHeroiPorIndice(ultimoIndice);
        await expect(page.locator('.hero-name')).toBeVisible();

        logger.info('Último herói selecionado com sucesso', {
            url: page.url(),
        });
    });

    test('UI-LIST-12 - deve acessar itens fora da área inicial', async ({
        page,
        logger,
    }) => {
        const heroesPage = new HeroesPage(page);
        const quantidade = await heroesPage.quantidadeDeHerois();
        const ultimoIndice = quantidade - 1;
        const ultimo = heroesPage.heroItems.nth(ultimoIndice);

        logger.step('Rolando até o último item da lista', {
            ultimoIndice,
        });

        await ultimo.scrollIntoViewIfNeeded();
        await expect(ultimo).toBeVisible();

        logger.info('Último item ficou visível após a rolagem');
    });

    test('UI-LIST-13 - deve reabrir a lista após selecionar', async ({
        page,
        logger,
    }) => {
        const heroesPage = new HeroesPage(page);
        const indiceSelecionado = 1;

        logger.step('Selecionando um herói antes de reabrir a lista', {
            indiceSelecionado,
        });

        await heroesPage.selecionarHeroiPorIndice(indiceSelecionado);

        logger.step('Reabrindo a lista de heróis');
        await heroesPage.abrirListaDeHerois();

        await expect(heroesPage.heroesModal).toBeVisible();

        logger.info('Lista reaberta com sucesso');
    });
});