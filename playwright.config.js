// playwright.config.js


module.exports = {
    timeout: 60000,
    use: {
      headless: false,
      debug: true,
      viewport: { width: 1280, height: 720 },
      ignoreHTTPSErrors: false,
      screenshot: 'only-on-failure',
      video: 'retain-on-failure',
    },
    retries: 2,
  };
  