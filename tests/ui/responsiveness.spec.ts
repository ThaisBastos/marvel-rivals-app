import { expect, test } from '../../fixtures/test';
import { HeroesPage } from '../../pages/HeroesPage';

const viewports = [
  {
    nome: 'desktop',
    width: 1440,
    height: 900,
  },
  {
    nome: 'tablet',
    width: 768,
    height: 1024,
  },
  {
    nome: 'mobile',
    width: 390,
    height: 844,
  },
];

for (const viewport of viewports) {
  test(`UI-06 - responsividade básica em ${viewport.nome}`, async ({
    page,
    logger,
  }) => {
    test.setTimeout(60_000);

    logger.step('Configurando viewport', viewport);

    await page.setViewportSize({
      width: viewport.width,
      height: viewport.height,
    });

    const heroesPage = new HeroesPage(page);

    logger.step('Acessando o portal na viewport configurada');
    await heroesPage.acessar();

    logger.info('Portal carregado para validação responsiva', {
      viewport: viewport.nome,
      largura: viewport.width,
      altura: viewport.height,
      url: page.url(),
    });

    logger.step('Validando a área principal de detalhes');

    await expect(
      heroesPage.heroDetails,
      `Os detalhes deveriam aparecer em ${viewport.nome}`,
    ).toBeVisible({
      timeout: 30_000,
    });

    logger.step('Validando o botão More Heroes');

    await expect(
      heroesPage.moreHeroesButton,
      `O botão More Heroes deveria estar visível em ${viewport.nome}`,
    ).toBeVisible({
      timeout: 30_000,
    });

    logger.info('Responsividade básica validada', {
      viewport: viewport.nome,
    });
  });
}