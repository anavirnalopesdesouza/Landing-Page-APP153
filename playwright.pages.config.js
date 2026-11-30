import { defineConfig } from '@playwright/test';

const baseURL = 'http://127.0.0.1:4175' + (process.env.VITE_BASE_PATH || '/Landing-Page-APP153/');
export default defineConfig({
  testDir:'./e2e-pages',
  use:{baseURL, channel:'chrome', screenshot:'only-on-failure'},
  webServer:{command:'node scripts/preview-pages.mjs', url:baseURL, reuseExistingServer:false},
});
