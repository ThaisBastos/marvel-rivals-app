import { expect, test } from '@playwright/test';
import { HeroesPage } from '../../pages/HeroesPage';
import { ConsoleMonitor } from '../../utils/ConsoleMonitor';

test.describe('Marvel Rivals Heroes - Transversais', () => {
  test('TRV-04 - múltiplos cliques não duplicam o modal', async ({ page }) => {
    const heroesPage = new HeroesPage(page);

    await heroesPage.acessar();
    await heroesPage.clicarVariasVezesEmMoreHeroes(3);

    await expect(heroesPage.heroesModal).toBeVisible({
      timeout: 20_000,
    });

    await expect(page.locator('.pop.select-pop.on')).toHaveCount(1);
  });

  test('TRV-05 - console sem erros', async ({ page }, testInfo) => {
    const monitor = new ConsoleMonitor(page);
    const heroesPage = new HeroesPage(page);
    await heroesPage.acessar();
    await heroesPage.abrirListaDeHerois();

    const erros = monitor.obterErros();
    await testInfo.attach('erros-console.json', {
      body: JSON.stringify(erros, null, 2),
      contentType: 'application/json',
    });
    expect(erros).toEqual([]);
  });

  test('UI-08 / TRV-06 - lista permanece utilizável se uma imagem falhar', async ({ page }) => {
    let bloqueada = false;

    await page.route('**/heros/**', async route => {
      if (!bloqueada && route.request().resourceType() === 'image') {
        bloqueada = true;
        await route.abort('failed');
        return;
      }
      await route.continue();
    });

    const heroesPage = new HeroesPage(page);
    await heroesPage.acessar();
    await heroesPage.abrirListaDeHerois();

    expect(bloqueada).toBe(true);
    await expect(heroesPage.heroesModal).toBeVisible();
    expect(await heroesPage.quantidadeDeHerois()).toBeGreaterThan(0);
  });
});
