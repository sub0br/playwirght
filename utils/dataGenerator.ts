import { faker } from '@faker-js/faker';

export class DataGenerator {
  /**
   * Mantemos os dados literais para o teste principal solicitado na PoC.
   */
  static getPocCredentials() {
    return {
      userName: 'Test',
      password: 'testpass',
    };
  }

  /**
   * Podemos utilizar o Faker para gerar dados randômicos em outros contextos e cenários negativos.
   */
  static generateRandomInvalidUser() {
    return {
      userName: faker.internet.username(),
      password: faker.internet.password(),
    };
  }

  /**
   * Geramos dados para o teste de Text Box.
   */
  static generateTextBoxData() {
    return {
      fullName: faker.person.fullName(),
      email: faker.internet.email(),
      currentAddress: faker.location.streetAddress(),
    };
  }
}
