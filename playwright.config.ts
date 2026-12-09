import { defineConfig, devices } from '@playwright/test';


export default defineConfig({
  testDir: './tests',
  fullyParallel: true,
  reporter: 'html',
  use: {
     baseURL :"https://www.google.com",
     headless: false,
     screenshot: 'only-on-failure',
     video:"retain-on-failure",

    trace: 'on-first-retry',
  },

  /* Configure projects for major browsers */
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },




    
  ],

  
});
