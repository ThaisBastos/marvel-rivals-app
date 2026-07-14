import { expect, Page } from '@playwright/test';
import { HeroAbilities } from '../components/HeroAbilities';
import { HeroInformation } from '../components/HeroInformation';
import { HeroNavigation } from '../components/HeroNavigation';
import { HeroStory } from '../components/HeroStory';

export class HeroDetailsPage {
    readonly page: Page;
    readonly information: HeroInformation;
    readonly abilities: HeroAbilities;
    readonly story: HeroStory;
    readonly navigation: HeroNavigation;

    constructor(page: Page) {
        this.page = page;
        this.information = new HeroInformation(page);
        this.abilities = new HeroAbilities(page);
        this.story = new HeroStory(page);
        this.navigation = new HeroNavigation(page);
    }

    async acessar(): Promise<void> {
        await this.page.goto('https://www.marvelrivals.com/heroes/index.html', {
            waitUntil: 'domcontentloaded',
            timeout: 60_000,
        });
        await expect(this.information.name).toBeVisible({ timeout: 30_000 });
    }
}
