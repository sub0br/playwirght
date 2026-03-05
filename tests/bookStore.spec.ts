import { test, expect } from '../fixtures/bookStore.fixture.ts';
import { CONSTANTS } from '../data/constants.ts';
import { DataGenerator } from '../utils/dataGenerator.ts';

test.describe('Book Store Application - Autenticação', () => {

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

  test('Validar bloqueio de login com credenciais incorretas (PoC)', async ({ bookStorePage }) => {
    // 1. Arrange: Obtendo os dados gerenciados sem hardcode no arquivo
    const { userName, password } = DataGenerator.getPocCredentials();

    // 2. Act: Interações via POM (Sublinhados por test.step implicitamente dentro da classe)
    await bookStorePage.accessBookStoreApplication();
    await bookStorePage.accessLoginMenu();
    await bookStorePage.submitLogin(userName, password);

    // 3. Assert: Assunções feitas no script de testes (Deixando Pages livres de Regras de Negócio)
    const errText = await bookStorePage.getErrorMessageContent();
    expect(errText).toContain(CONSTANTS.MESSAGES.INVALID_LOGIN);
  });

});
