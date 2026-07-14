import { expect, test } from '../../fixtures/test';
import { HeroDetailsPage } from '../../pages/HeroDetailsPage';

test.describe('Marvel Rivals Heroes - Detalhes', () => {
    test.beforeEach(async ({ page, logger }) => {
        logger.step('Acessando a página de detalhes do herói');
        await new HeroDetailsPage(page).acessar();
        logger.info('Página de detalhes carregada', {
            url: page.url(),
        });
    });

    test('UI-01 - deve carregar a página', async ({ page, logger }) => {
        const detailsPage = new HeroDetailsPage(page);

        logger.step('Validando informações visíveis do herói');
        await detailsPage.information.validarInformacoesVisiveis();

        logger.info('Informações principais exibidas corretamente');
    });

    test('UI-DET-03 - deve renderizar a imagem principal', async ({ page, logger }) => {
        const detailsPage = new HeroDetailsPage(page);

        logger.step('Validando carregamento da imagem principal');
        await detailsPage.information.validarImagemPrincipal();

        logger.info('Imagem principal carregada corretamente');
    });

    test('UI-DET-04 - deve exibir habilidades', async ({ page, logger }) => {
        const detailsPage = new HeroDetailsPage(page);

        logger.step('Abrindo a seção de habilidades');
        await detailsPage.abilities.abrirEValidar();

        logger.info('Seção de habilidades exibida corretamente');
    });

    test('UI-DET-05 - deve exibir lore', async ({ page, logger }) => {
        const detailsPage = new HeroDetailsPage(page);

        logger.step('Abrindo a seção de Lore');
        await detailsPage.story.abrirEValidar();

        logger.info('Seção de Lore exibida corretamente');
    });

    test('UI-DET-06 - deve navegar para o próximo', async ({ page, logger }) => {
        const detailsPage = new HeroDetailsPage(page);
        const urlAnterior = page.url();

        logger.step('Navegando para o próximo herói', {
            urlAnterior,
        });

        await detailsPage.navigation.navegarParaProximo();

        logger.info('Navegação para o próximo herói concluída', {
            urlAtual: page.url(),
        });
    });

    test('UI-DET-07 - deve navegar para o anterior', async ({ page, logger }) => {
        const detailsPage = new HeroDetailsPage(page);
        const urlAnterior = page.url();

        logger.step('Navegando para o herói anterior', {
            urlAnterior,
        });

        await detailsPage.navigation.navegarParaAnterior();

        logger.info('Navegação para o herói anterior concluída', {
            urlAtual: page.url(),
        });
    });
});