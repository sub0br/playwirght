import { test, expect } from '../fixtures/elements.fixture.ts';
import { CONSTANTS } from '../data/constants.ts';
import { DataGenerator } from '../utils/dataGenerator.ts';

test.describe('Elements Feature - Text Box', () => {

  // Setup: Responsável por garantir as condições iniciais
  test.beforeEach(async ({ basePage }) => {
    await basePage.navigateTo(CONSTANTS.URLS.BASE_URL);
  });

  // Teardown: Smart Clean garantindo isolamento absoluto entre os testes e removendo resíduos (como cache, state)
  test.afterEach(async ({ page }) => {
    await page.evaluate(() => {
      localStorage.clear();
      sessionStorage.clear();
    });
    await page.context().clearCookies();
  });

  test('Validar se o quadro de resposta abaixo do botão contém os dados digitados', async ({ elementsPage }) => {
    // 1. Arrange: Obtendo os dados gerenciados sem hardcode no arquivo
    const testData = DataGenerator.generateTextBoxData();

    // 2. Act: Interações combinadas com passos BDD
    await test.step('Dado que acessei o site', async () => {
      await elementsPage.waitForPageLoad();
    });

    await test.step('E cliquei em Elements', async () => {
      await elementsPage.clickElementsCard();
    });

    await test.step('E Cliquei em texto box', async () => {
      await elementsPage.clickTextBoxMenu();
    });

    await test.step('Quando eu preencher os campos NOME, email e Endereço', async () => {
      await elementsPage.fillTextBoxForm(
        testData.fullName,
        testData.email,
        testData.currentAddress
      );
    });

    await test.step('E clicar em Submit', async () => {
      await elementsPage.submitForm();
    });

    // 3. Assert: Assunções feitas no script de testes
    await test.step('Então o sistema deve exibir os dados digitados em um quadro abaixo dos campos', async () => {
      const outputData = await elementsPage.getOutputData();
      
      expect(outputData.name).toContain(testData.fullName);
      expect(outputData.email).toContain(testData.email);
      expect(outputData.address).toContain(testData.currentAddress);
    });
  });

});
