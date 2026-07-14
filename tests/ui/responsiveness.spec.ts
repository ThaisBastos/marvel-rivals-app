import { expect, test } from '@playwright/test';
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
  }) => {
    test.setTimeout(60_000);

    await page.setViewportSize({
      width: viewport.width,
      height: viewport.height,
    });

    const heroesPage = new HeroesPage(page);

    await heroesPage.acessar();

    await expect(
      heroesPage.heroDetails,
      `Os detalhes deveriam aparecer em ${viewport.nome}`,
    ).toBeVisible({
      timeout: 30_000,
    });

    await expect(
      heroesPage.moreHeroesButton,
      `O botão More Heroes deveria estar visível em ${viewport.nome}`,
    ).toBeVisible({
      timeout: 30_000,
    });
  });
}