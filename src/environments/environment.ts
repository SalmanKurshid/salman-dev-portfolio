export const environment = {
  production: false,
  /** Base URL of the contact-form backend. Empty string disables remote submit. */
  contactApiUrl: '',
  /**
   * Web3Forms access key — delivers contact submissions straight to your email.
   * Get a free key (no signup) at https://web3forms.com → enter your email →
   * the access key is emailed to you. Paste it here (and in environment.prod.ts).
   * Leave empty to keep the simulated (no-op) success behavior.
   */
  web3formsKey: '41d37f52-8616-41b5-a660-e1b101c92266',
  /**
   * Serverless GitHub proxy (`api/github.ts`). Empty in dev because `ng serve`
   * has no functions runtime — the service calls api.github.com directly, which
   * is fine against the 60/hour unauthenticated budget. Set to '/api/github'
   * only if you run `vercel dev`.
   */
  githubProxyUrl: '',
  githubUsername: 'SalmanKurshid',
};
