import { Page, test } from '@playwright/test';

export class BasePage {
  readonly page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  /**
   * Navegação genérica que pode ser usada por qualquer page ou no setup da Fixture/Spec.
   */
  async navigateTo(path: string = '/') {
    await test.step(`Acessando a URL: ${path}`, async () => {
      await this.page.goto(path);
    });
  }

  /**
   * Helper genérico para aguardar o carregamento da página.
   */
  async waitForPageLoad() {
    await test.step('Aguardando networkidle', async () => {
      await this.page.waitForLoadState('networkidle');
    });
  }
}
