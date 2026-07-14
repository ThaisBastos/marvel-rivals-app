import { expect, Locator, Page } from '@playwright/test';

export class HeroNavigation {
    readonly previousButton: Locator;
    readonly nextButton: Locator;
    readonly heroName: Locator;

    constructor(page: Page) {
        this.previousButton = page.locator('.hero-prev');
        this.nextButton = page.locator('.hero-next');
        this.heroName = page.locator('.hero-name');
    }

    private async navegar(button: Locator): Promise<void> {
        const nomeAnterior = (await this.heroName.innerText()).trim();
        await button.click();
        await expect.poll(async () => (await this.heroName.innerText()).trim(), {
            timeout: 15_000,
        }).not.toBe(nomeAnterior);
    }

    async navegarParaProximo(): Promise<void> {
        await this.navegar(this.nextButton);
    }

    async navegarParaAnterior(): Promise<void> {
        await this.navegar(this.previousButton);
    }
}
