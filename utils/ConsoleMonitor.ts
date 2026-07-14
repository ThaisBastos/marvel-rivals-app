import { Page } from '@playwright/test';

export class ConsoleMonitor {
  private readonly errors: string[] = [];

  constructor(page: Page) {
    page.on('console', message => {
      if (message.type() === 'error') this.errors.push(`[console] ${message.text()}`);
    });

    page.on('pageerror', error => {
      this.errors.push(`[pageerror] ${error.message}`);
    });
  }

  obterErros(): string[] {
    return [...this.errors];
  }
}
