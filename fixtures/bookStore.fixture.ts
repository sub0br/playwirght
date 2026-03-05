import { test as baseTest } from '@playwright/test';
import { BasePage } from '../pages/base.page.ts';
import { BookStorePage } from '../pages/bookStore.page.ts';

/**
 * Declaração dos tipos das nossas Fixtures Customizadas.
 */
type CustomFixtures = {
  basePage: BasePage;
  bookStorePage: BookStorePage;
};

/**
 * Estendemos o 'test' original do Playwright com as instâncias das nossas Pages.
 * Isso garante que não precisamos fazer `new BookStorePage(page)` na spec.
 */
export const test = baseTest.extend<CustomFixtures>({
  basePage: async ({ page }, use) => {
    const basePage = new BasePage(page);
    await use(basePage);
  },
  
  bookStorePage: async ({ page }, use) => {
    const bookStorePage = new BookStorePage(page);
    await use(bookStorePage);
  },
});

// Re-exportamos o expect do Playwright para que a Spec utilize tudo do arquivo da fixture
export { expect } from '@playwright/test';
