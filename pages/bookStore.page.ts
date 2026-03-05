import { Page, Locator, test } from '@playwright/test';
import { BasePage } from './base.page.ts'; // Ou '.ts', garantiremos no runner a resolução

export class BookStorePage extends BasePage {
  // Locators
  readonly categoryBookStoreApp: Locator;
  readonly menuLogin: Locator;
  readonly inputUserName: Locator;
  readonly inputPassword: Locator;
  readonly btnLogin: Locator;
  readonly errorMessageDiv: Locator;

  constructor(page: Page) {
    super(page);
    // Identificadores de elementos da interface
    this.categoryBookStoreApp = page.locator('.card').filter({ hasText: 'Book Store Application' });
    this.menuLogin = page.locator('li#item-0').filter({ hasText: 'Login' });
    this.inputUserName = page.locator('#userName');
    this.inputPassword = page.locator('#password');
    this.btnLogin = page.locator('#login');
    this.errorMessageDiv = page.locator('#name'); // Em DemoQA, o erro de login fica em <p id="name">
  }

  async accessBookStoreApplication() {
    await test.step('Clicar no card "Book Store Application"', async () => {
      // Usando scroll para garantir que ads na DemoQA não atrapalhem o click
      await this.categoryBookStoreApp.scrollIntoViewIfNeeded();
      await this.categoryBookStoreApp.click();
    });
  }

  async accessLoginMenu() {
    await test.step('Clicar no item de menu "Login"', async () => {
      await this.menuLogin.scrollIntoViewIfNeeded();
      await this.menuLogin.click();
    });
  }

  async submitLogin(userName: string, pass: string) {
    await test.step(`Realizar login com o usuário: ${userName}`, async () => {
      await this.inputUserName.fill(userName);
      await this.inputPassword.fill(pass);
      await this.btnLogin.click();
    });
  }

  async getErrorMessageContent() {
    return await test.step('Capturar texto da mensagem de erro', async () => {
      await this.errorMessageDiv.waitFor({ state: 'visible' });
      return this.errorMessageDiv.textContent();
    });
  }
}
