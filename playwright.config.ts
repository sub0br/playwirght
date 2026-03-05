import { defineConfig, devices } from '@playwright/test';
import * as dotenv from 'dotenv';
import path from 'path';

// Carrega as variáveis de ambiente (.env)
dotenv.config({ path: path.resolve(__dirname, '.env') });

export default defineConfig({
  testDir: './tests',
  /* Tempo máximo que um teste pode rodar. */
  timeout: 30 * 1000,
  expect: {
    timeout: 5000
  },
  /* Isolamento de Execução: evitar colisões de dados em ambientes locais */
  fullyParallel: false,
  workers: 1,
  
  /* Retries baseados no ambiente */
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  
  /* Relatório HTML */
  reporter: 'html',
  
  /* Configurações Globais / Use */
  use: {
    /* Base URL vindo do .env ou com fallback para o ambiente de testes atual */
    baseURL: process.env.BASE_URL || 'https://demoqa.com',
    
    /* Observabilidade voltada para performance e debug */
    trace: 'on-first-retry',
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
  },

  /* Run tests across major browsers */
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
    // Adicione mais browsers conforme necessidade
  ],
});
