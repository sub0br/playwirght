import { Locator, Page } from '@playwright/test';
import { BasePage } from './base.page.ts';
import { test } from '@playwright/test';

export class ElementsPage extends BasePage {
  readonly elementsCard: Locator;
  readonly textBoxMenu: Locator;
  readonly fullNameInput: Locator;
  readonly emailInput: Locator;
  readonly addressInput: Locator;
  readonly submitButton: Locator;
  
  readonly outputName: Locator;
  readonly outputEmail: Locator;
  readonly outputAddress: Locator;

  constructor(page: Page) {
    super(page);
    this.elementsCard = page.locator('.card').filter({ hasText: 'Elements' });
    this.textBoxMenu = page.locator('li#item-0').filter({ hasText: 'Text Box' });
    this.fullNameInput = page.locator('#userName');
    this.emailInput = page.locator('#userEmail');
    this.addressInput = page.locator('#currentAddress');
    this.submitButton = page.locator('#submit');
    
    this.outputName = page.locator('#output #name');
    this.outputEmail = page.locator('#output #email');
    this.outputAddress = page.locator('#output #currentAddress');
  }

  async clickElementsCard() {
    await test.step('Clicar no card de Elements', async () => {
      await this.elementsCard.scrollIntoViewIfNeeded();
      await this.elementsCard.click();
    });
  }

  async clickTextBoxMenu() {
    await test.step('Clicar no menu Text Box', async () => {
      await this.textBoxMenu.scrollIntoViewIfNeeded();
      await this.textBoxMenu.click();
    });
  }

  async fillTextBoxForm(name: string, email: string, address: string) {
    await test.step(`Preencher os campos da Text Box com nome: ${name}, email: ${email}, endereço: ${address}`, async () => {
      await this.fullNameInput.fill(name);
      await this.emailInput.fill(email);
      await this.addressInput.fill(address);
    });
  }

  async submitForm() {
    await test.step('Clicar no botão Submit', async () => {
      await this.submitButton.scrollIntoViewIfNeeded();
      await this.submitButton.click();
    });
  }

  async getOutputData() {
    return await test.step('Obter os dados exibidos no quadro de resposta', async () => {
      const name = await this.outputName.innerText();
      const email = await this.outputEmail.innerText();
      const address = await this.outputAddress.innerText();

      return {
        name,
        email,
        address
      };
    });
  }
}
