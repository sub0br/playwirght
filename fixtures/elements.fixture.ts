import { test as baseTest } from '@playwright/test';
import { BasePage } from '../pages/base.page.ts';
import { ElementsPage } from '../pages/elements.page.ts';

type CustomFixtures = {
  basePage: BasePage;
  elementsPage: ElementsPage;
};

export const test = baseTest.extend<CustomFixtures>({
  basePage: async ({ page }, use) => {
    const basePage = new BasePage(page);
    await use(basePage);
  },
  
  elementsPage: async ({ page }, use) => {
    const elementsPage = new ElementsPage(page);
    await use(elementsPage);
  },
});

export { expect } from '@playwright/test';
