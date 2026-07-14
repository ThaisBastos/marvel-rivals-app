import { expect, Locator, Page } from '@playwright/test';

export class HeroAbilities {
    readonly button: Locator;
    readonly section: Locator;
    readonly title: Locator;
    readonly content: Locator;

    constructor(page: Page) {
        this.button = page.locator('.hero-details .img-info .abilties');
        this.section = page.locator('.hero-abilties');
        this.title = this.section.locator('.title');
        this.content = this.section.locator('.abilties-wrap');
    }

    async abrirEValidar(): Promise<void> {
        await expect(
            this.button,
            'O botão Abilities deveria existir na página',
        ).toHaveCount(1);

        await this.button.scrollIntoViewIfNeeded();

        await expect(
            this.button,
            'O botão Abilities deveria estar visível',
        ).toBeVisible({
            timeout: 30_000,
        });

        await expect(
            this.button,
            'O botão Abilities deveria estar habilitado',
        ).toBeEnabled();

        await this.button.hover();

        await this.button.click({
            timeout: 20_000,
        });

        await expect(
            this.section,
            'A seção de habilidades deveria ser exibida após o clique',
        ).toBeVisible({
            timeout: 20_000,
        });

        await expect(this.title).toContainText(/ABILITIES/i);
        await expect(this.content).toBeVisible();
    }
}