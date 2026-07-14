import { test } from '@playwright/test';
import { HeroDetailsPage } from '../../pages/HeroDetailsPage';

test.describe('Marvel Rivals Heroes - Detalhes', () => {
    test.beforeEach(async ({ page }) => {
        await new HeroDetailsPage(page).acessar();
    });

    test('UI-01 - deve carregar a página', async ({ page }) => {
        await new HeroDetailsPage(page).information.validarInformacoesVisiveis();
    });

    test('UI-DET-03 - deve renderizar a imagem principal', async ({ page }) => {
        await new HeroDetailsPage(page).information.validarImagemPrincipal();
    });

    test('UI-DET-04 - deve exibir habilidades', async ({ page }) => {
        await new HeroDetailsPage(page).abilities.abrirEValidar();
    });

    test('UI-DET-05 - deve exibir lore', async ({ page }) => {
        await new HeroDetailsPage(page).story.abrirEValidar();
    });

    test('UI-DET-06 - deve navegar para o próximo', async ({ page }) => {
        await new HeroDetailsPage(page).navigation.navegarParaProximo();
    });

    test('UI-DET-07 - deve navegar para o anterior', async ({ page }) => {
        await new HeroDetailsPage(page).navigation.navegarParaAnterior();
    });
});
