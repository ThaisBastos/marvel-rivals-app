import { expect, Locator, Page } from '@playwright/test';

export class HeroInformation {
    readonly container: Locator;
    readonly name: Locator;
    readonly intro: Locator;
    readonly images: Locator;

    constructor(page: Page) {
        this.container = page.locator('.hero-details');
        this.name = this.container.locator('.hero-name');
        this.intro = this.container.locator('.hero-intro');
        this.images = this.container.locator('img');
    }

    async validarInformacoesVisiveis(): Promise<void> {
        await expect(this.container).toBeVisible();
        await expect(this.name).toBeVisible();
        await expect(this.intro).toBeVisible();

        await expect(this.name).not.toHaveText('');
        await expect(this.intro).not.toHaveText('');
    }

    async validarImagemPrincipal(): Promise<void> {
        await expect
            .poll(
                async () => {
                    return this.images.evaluateAll(
                        (elements: HTMLImageElement[]) =>
                            elements.some(
                                (image) =>
                                    image.complete &&
                                    image.naturalWidth > 0 &&
                                    image.naturalHeight > 0,
                            ),
                    );
                },
                {
                    message:
                        'Pelo menos uma imagem válida do herói deveria estar carregada',
                    timeout: 30_000,
                    intervals: [500, 1_000, 2_000],
                },
            )
            .toBe(true);
    }

    async obterNome(): Promise<string> {
        return (await this.name.innerText()).trim();
    }
}