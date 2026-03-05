# Playwright Test Suite Architecture

Este diretório contém a suíte de testes E2E (End-to-End) construída com [Playwright](https://playwright.dev/). Este documento tem como objetivo auxiliar desenvolvedores e QAs na compreensão da arquitetura do projeto e nos padrões de código adotados, garantindo consistência técnica na manutenção e evolução dos testes.

> **Nota:** Este documento foca estritamente na arquitetura e boas práticas de automação, não abordando regras de negócio específicas da aplicação. O documento deve ser atualizado e revisado conforme a evolução do projeto.

---

## Estrutura de Diretórios

O projeto segue uma arquitetura modular robusta para test automation:

```text
playwright/
├── data/                  # Constantes globais e arquivos para Data-Driven Testing (JSONs).
├── fixtures/              # Injeção de dependência e setup de estado Customizado do Playwright.
├── pages/                 # Classes do Page Object Model (POM).
├── tests/                 # Arquivos de especificações de teste (Specs).
├── utils/                 # Helpers, geradores de dados aleatórios personalizados.
└── playwright.config.ts   # Configuração central do runner do Playwright.
```

---

## Configurações Centrais (`playwright.config.ts`)

1. **Isolamento de Execução:**
    - `workers: 1` e `fullyParallel: false`: Esta decisão arquitetural visa **evitar colisões de dados** (Race Conditions) em ambientes locais, já que testes complexos manipulam as mesmas coleções/entidades.
2. **Gerenciamento de Variáveis de Ambiente:**
    - Uso do `dotenv` para carregar credenciais sensíveis e URLs (`BASE_URL`, `USER_NAME`).
3. **Observabilidade:**
    - `trace: 'on-first-retry'` e `screenshot: 'only-on-failure'` visando performance e facilidade no debug contínuo.

---

## Arquitetura do Código e Padrões (Best Practices)

### 1. Injeção de Dependências Customizada (`fixtures/`)

Ao invés de instanciar Pages repetidas vezes nos testes (ex: `const myPage = new DigitalTwinPage(page)`), utilizamos o padrão de **Fixtures Customizadas** do Playwright (`dt.fixtures.ts`).

- **Regra:** Não importe `test` e `expect` diretamente de `@playwright/test` dentro das `specs`. Importe sempre a fixture customizada.
- **Por que?** Isso isola o setup de inicialização de classes. Se a hierarquia do construtor de uma page mudar, atualizamos em apenas 1 lugar, no `fixture`.

### 2. Uso do Page Object Model (POM)

A interface de usuário e suas interações ficam estritamente dentro da pasta `pages/`. Todas as operações em um POM devem estar sublinhadas pelo método `test.step()`.

- **Responsabilidade das Classes base (`base.page.ts`):** Cenários sistêmicos comuns (Login, Nav bar, Logout) ficam disponíveis em interfaces bases injetadas na Fixture global.
- **Asserções Estratégicas:** Deixe asserções de Regras de Negócios nos arquivos de `.spec.ts`, reservando as Pages para asserções transacionais curtas (ex: esperando loader sumir ou checando se salvou na tela).

### 3. Gerenciamento Próprio de Dados Randômicos (`utils/dataGenerator.ts`)

Para garantir integridade e reuso do comportamento de mocking, nós envelopamos as bibliotecas (`@faker-js/faker`) dentro de nossos próprios Singletons ou Constantes geradoras de Domínio de testes.

- **Regras:** Absolutamente nenhum dado ou ID hardcoded no `.spec.ts`. Consuma funções de `DataGenerator.xxx()`.
- **Por que?** Torna o `.spec` perfeitamente limpo e descritivo. Múltiplos arquivos consumindo os mesmos padrões de nomes para gerar logs consistentes no sistema real.

### 4. Orquestração e Hardcodes centralizados (`data/constants.ts`)

Variáveis estáticas pesadas ou de "Magic Numbers" devem residir aqui.

- _Exemplo:_ Offset em canvas (X: 150, Y: 10) ou hierarquias estritas de deleção (`TYPES_BOTTOM_UP`).

---

## Padrões Táticos na Escrita de Testes (`tests/*.spec.ts`)

Se você for escrever um novo Spec, obedeça a seguinte liturgia:

1. **Setup & Teardown Responsáveis:**
    - Sempre use `test.beforeEach` para inicializar dados na sessão (ex: Injetar usuário logado e resetar banco para sua thread especifica).
    - No `test.afterEach`, empregue uma função defensiva (Smart Clean) caso o teste tenha sido `passed` ou `failed` de maneira que deixe lixo na UI.
2. **Isolamento Absoluto:**
    - Não crie cascata de dados. O `Caso de Sucesso` número 2 não deve depender do estado gerado no `Caso de Sucesso` número 1. Se algo deve ser reutilizado extensivamente, avalie usar Data-Driven (arquivos de snapshot no BeforeAll) e não depender de fluxos entre blocos `test()`.

---

## Como Rodar e Investigar

**Rodar tudo (com interface gráfica Interativa):**

```bash
npx playwright test --ui
```

**Rodar testes blind (Headless):**

```bash
npx playwright test
```

**Ver relatório e Logs de erro:**

```bash
npx playwright show-report
```
