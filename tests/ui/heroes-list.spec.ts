import { expect, test } from '@playwright/test';
import { HeroesPage } from '../../pages/HeroesPage';

test.describe('Marvel Rivals Heroes - Listagem', () => {
    test.describe.configure({
        timeout: 90_000,
    });

    test.beforeEach(async ({ page }) => {
        const heroesPage = new HeroesPage(page);

        await heroesPage.acessar();
        await heroesPage.abrirListaDeHerois();
    });

    test('UI-02 - deve exibir a lista de heróis', async ({ page }) => {
        const heroesPage = new HeroesPage(page);
        await expect(heroesPage.heroesModal).toBeVisible();
        expect(await heroesPage.quantidadeDeHerois()).toBeGreaterThan(0);
    });

    test('UI-03 - deve navegar para o detalhe', async ({ page }) => {
        const heroesPage = new HeroesPage(page);
        const selecionado = await heroesPage.selecionarHeroiPorIndice(1);
        await heroesPage.validarUrlDoHeroiSelecionado(selecionado.heroId, selecionado.dataIndex);
        await expect(page.locator('.hero-name')).toBeVisible();
    });

    test('UI-05 - deve renderizar imagens', async ({ page }) => {
        await new HeroesPage(page).validarImagensCarregadas();
    });

    test('UI-LIST-04 - identificadores válidos e índices sequenciais', async ({ page }) => {
        await new HeroesPage(page).validarEstruturaDosHerois();
    });

    test('UI-LIST-06 - não deve possuir IDs duplicados', async ({ page }) => {
        const ids = await new HeroesPage(page).obterIdsDosHerois();
        expect(new Set(ids).size).toBe(ids.length);
    });

    test('UI-LIST-10 - deve selecionar um herói no meio', async ({ page }) => {
        const heroesPage = new HeroesPage(page);
        const quantidade = await heroesPage.quantidadeDeHerois();
        await heroesPage.selecionarHeroiPorIndice(Math.floor(quantidade / 2));
        await expect(page.locator('.hero-name')).toBeVisible();
    });

    test('UI-LIST-11 - deve selecionar o último herói', async ({ page }) => {
        const heroesPage = new HeroesPage(page);
        const quantidade = await heroesPage.quantidadeDeHerois();
        await heroesPage.selecionarHeroiPorIndice(quantidade - 1);
        await expect(page.locator('.hero-name')).toBeVisible();
    });

    test('UI-LIST-12 - deve acessar itens fora da área inicial', async ({ page }) => {
        const heroesPage = new HeroesPage(page);
        const quantidade = await heroesPage.quantidadeDeHerois();
        const ultimo = heroesPage.heroItems.nth(quantidade - 1);
        await ultimo.scrollIntoViewIfNeeded();
        await expect(ultimo).toBeVisible();
    });

    test('UI-LIST-13 - deve reabrir a lista após selecionar', async ({ page }) => {
        const heroesPage = new HeroesPage(page);
        await heroesPage.selecionarHeroiPorIndice(1);
        await heroesPage.abrirListaDeHerois();
        await expect(heroesPage.heroesModal).toBeVisible();
    });
});
