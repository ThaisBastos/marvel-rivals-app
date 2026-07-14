import { expect, Locator, Page } from '@playwright/test';

export class HeroStory {
    readonly button: Locator;
    readonly section: Locator;
    readonly title: Locator;
    readonly heroName: Locator;
    readonly lore: Locator;

    constructor(page: Page) {
        this.button = page.locator('.btn-lore');
        this.section = page.locator('.hero-stroy');
        this.title = this.section.locator('.title');
        this.heroName = this.section.locator('.hero-name2');
        this.lore = this.section.locator('.hero-lore');
    }

    async abrirEValidar(): Promise<void> {
        await this.button.click();
        await expect(this.section).toBeVisible();
        await expect(this.title).toContainText(/LORE/i);
        await expect(this.heroName).toBeVisible();
        await expect(this.lore).toBeVisible();
    }
}