import { expect, Locator, Page } from '@playwright/test';

export class HeroesPage {
    readonly page: Page;
    readonly heroDetails: Locator;
    readonly moreHeroesButton: Locator;
    readonly heroesModal: Locator;
    readonly heroItems: Locator;

    constructor(page: Page) {
        this.page = page;
        this.heroDetails = page.locator('.hero-details');
        this.moreHeroesButton = page.locator('.more-btn');
        this.heroesModal = page.locator('.pop.select-pop');
        this.heroItems = this.heroesModal.locator('.select-list > li');
    }

    async acessar(): Promise<void> {
        await this.page.goto(
            'https://www.marvelrivals.com/heroes/index.html',
            {
                waitUntil: 'domcontentloaded',
                timeout: 60_000,
            },
        );

        await expect(this.page).toHaveTitle(/Marvel Rivals/i);

        await expect(this.heroDetails).toBeVisible({
            timeout: 30_000,
        });

        await expect(this.moreHeroesButton).toBeVisible({
            timeout: 30_000,
        });

        await expect(this.moreHeroesButton).toBeEnabled({
            timeout: 30_000,
        });
    }

    async abrirListaDeHerois(): Promise<void> {
        await expect(
            this.moreHeroesButton,
            'O botão More Heroes deveria existir',
        ).toHaveCount(1);

        await expect(
            this.moreHeroesButton,
            'O botão More Heroes deveria estar visível',
        ).toBeVisible({
            timeout: 30_000,
        });

        /*
         * O botão permanece animado na interface.
         * dispatchEvent dispara o evento real sem exigir estabilidade visual.
         */
        await this.moreHeroesButton.dispatchEvent('click');

        await expect(
            this.heroesModal,
            'A lista de heróis deveria abrir',
        ).toBeVisible({
            timeout: 20_000,
        });

        await expect(
            this.heroItems.first(),
            'A lista deveria possuir ao menos um herói',
        ).toBeVisible({
            timeout: 20_000,
        });
    }

    async quantidadeDeHerois(): Promise<number> {
        return this.heroItems.count();
    }

    async obterIdsDosHerois(): Promise<string[]> {
        return this.heroItems.evaluateAll(items =>
            items.map(item => item.getAttribute('data-id')).filter((id): id is string => Boolean(id))
        );
    }

    async validarEstruturaDosHerois(): Promise<void> {
        const quantidade = await this.quantidadeDeHerois();
        expect(quantidade).toBeGreaterThan(0);

        for (let index = 0; index < quantidade; index += 1) {
            const item = this.heroItems.nth(index);
            const image = item.locator('img');

            await expect(item).toHaveAttribute('data-id', /.+/);
            await expect(item).toHaveAttribute('data-index', String(index));
            await expect(image).toHaveCount(1);
            await expect(image).toHaveAttribute('src', /^https?:\/\//);
        }
    }

    async validarImagensCarregadas(): Promise<void> {
        const quantidade = await this.quantidadeDeHerois();

        expect(
            quantidade,
            'A lista deveria conter ao menos um herói',
        ).toBeGreaterThan(0);

        for (let index = 0; index < quantidade; index += 1) {
            const item = this.heroItems.nth(index);
            const image = item.locator('img');

            await item.scrollIntoViewIfNeeded();

            await expect(
                image,
                `A imagem do herói no índice ${index} deveria existir`,
            ).toHaveCount(1);

            await expect(
                image,
                `A imagem do herói no índice ${index} deveria possuir uma URL`,
            ).toHaveAttribute('src', /^https?:\/\//);

            await expect
                .poll(
                    async () =>
                        image.evaluate(
                            (element: HTMLImageElement) =>
                                element.complete &&
                                element.naturalWidth > 0 &&
                                element.naturalHeight > 0,
                        ),
                    {
                        message: `A imagem do índice ${index} deveria carregar`,
                        timeout: 20_000,
                        intervals: [500, 1_000, 2_000],
                    },
                )
                .toBe(true);
        }
    }

    async selecionarHeroiPorIndice(index: number): Promise<{ heroId: string; dataIndex: string }> {
        const quantidade = await this.quantidadeDeHerois();
        expect(index).toBeGreaterThanOrEqual(0);
        expect(index).toBeLessThan(quantidade);

        const item = this.heroItems.nth(index);
        await item.scrollIntoViewIfNeeded();

        const heroId = await item.getAttribute('data-id');
        const dataIndex = await item.getAttribute('data-index');

        expect(heroId).toBeTruthy();
        expect(dataIndex).toBeTruthy();

        const urlAnterior = this.page.url();
        await item.click();

        await expect(this.heroesModal).not.toBeVisible({ timeout: 15_000 });
        await expect.poll(() => this.page.url(), { timeout: 15_000 }).not.toBe(urlAnterior);

        return { heroId: heroId!, dataIndex: dataIndex! };
    }

    async validarUrlDoHeroiSelecionado(heroId: string, dataIndex: string): Promise<void> {
        const url = this.page.url();
        expect(url.includes(`id=${heroId}`) || url.includes(`heroId=${dataIndex}`)).toBe(true);
    }

    async clicarVariasVezesEmMoreHeroes(
        quantidadeDeCliques: number,
    ): Promise<void> {
        await expect(this.moreHeroesButton).toBeVisible({
            timeout: 30_000,
        });

        for (let clique = 0; clique < quantidadeDeCliques; clique += 1) {
            await this.moreHeroesButton.dispatchEvent('click');
        }
    }
}
