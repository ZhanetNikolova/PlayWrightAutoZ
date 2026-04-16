// @ts-check
import { chromium, defineConfig, devices } from '@playwright/test';


/**
 * @see https://playwright.dev/docs/test-configuration
 */
 const config = ({
   testDir: './tests',
  timeout: 50 *1000,
   expect : {
    timeout: 5000,
   },
   reporter : 'html',

  use: {
   
    browserName : 'chromium',
    headless : false,
    /* Collect trace when retrying the failed test. See https://playwright.dev/docs/trace-viewer */
    screenshot: 'on',
    trace: 'retain-on-failure', // 'off','on'
  },

});  module.exports = config


