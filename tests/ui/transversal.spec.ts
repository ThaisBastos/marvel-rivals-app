import { expect, test } from '../../fixtures/test';
import { HeroesPage } from '../../pages/HeroesPage';
import { ConsoleMonitor } from '../../utils/ConsoleMonitor';

test.describe('Marvel Rivals Heroes - Transversais', () => {
  test('TRV-04 - múltiplos cliques não duplicam o modal', async ({
    page,
    logger,
  }) => {
    const heroesPage = new HeroesPage(page);
    const quantidadeCliques = 3;

    logger.step('Acessando o portal');
    await heroesPage.acessar();

    logger.step('Executando múltiplos cliques em More Heroes', {
      quantidadeCliques,
    });

    await heroesPage.clicarVariasVezesEmMoreHeroes(
      quantidadeCliques,
    );

    await expect(heroesPage.heroesModal).toBeVisible({
      timeout: 20_000,
    });

    const modaisAtivos = page.locator('.pop.select-pop.on');

    await expect(modaisAtivos).toHaveCount(1);

    logger.info('Comportamento de múltiplos cliques validado', {
      quantidadeCliques,
      quantidadeModaisAtivos: await modaisAtivos.count(),
    });
  });

  test(
    'TRV-05 - console sem erros',
    async ({ page, logger }, testInfo) => {
      const monitor = new ConsoleMonitor(page);
      const heroesPage = new HeroesPage(page);

      logger.step('Acessando o portal');
      await heroesPage.acessar();

      logger.step('Abrindo a lista de heróis');
      await heroesPage.abrirListaDeHerois();

      const errors = monitor.obterErros();

      logger.info('Erros coletados pelo monitor', {
        quantidade: errors.length,
        errors,
      });

      await testInfo.attach('erros-console.json', {
        body: JSON.stringify(errors, null, 2),
        contentType: 'application/json',
      });

      expect(errors).toEqual([]);

      logger.info('Console validado sem erros');
    },
  );

  test(
    'UI-08 / TRV-06 - lista permanece utilizável se uma imagem falhar',
    async ({ page, logger }) => {
      let bloqueada = false;
      let urlBloqueada = '';

      logger.step('Configurando interceptação de imagem');

      await page.route('**/heros/**', async (route) => {
        if (
          !bloqueada &&
          route.request().resourceType() === 'image'
        ) {
          bloqueada = true;
          urlBloqueada = route.request().url();

          logger.warn('Imagem bloqueada de forma controlada', {
            url: urlBloqueada,
          });

          await route.abort('failed');
          return;
        }

        await route.continue();
      });

      const heroesPage = new HeroesPage(page);

      logger.step('Acessando o portal com falha de imagem simulada');
      await heroesPage.acessar();

      logger.step('Abrindo a lista de heróis');
      await heroesPage.abrirListaDeHerois();

      const quantidade = await heroesPage.quantidadeDeHerois();

      logger.info('Estado da aplicação após a falha simulada', {
        imagemBloqueada: bloqueada,
        urlBloqueada,
        quantidadeHerois: quantidade,
      });

      expect(bloqueada).toBe(true);
      await expect(heroesPage.heroesModal).toBeVisible();
      expect(quantidade).toBeGreaterThan(0);

      logger.info('Lista permaneceu utilizável após a falha de imagem');
    },
  );
});