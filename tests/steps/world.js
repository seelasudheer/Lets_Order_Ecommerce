import { setWorldConstructor } from '@cucumber/cucumber';

export class LetsOrderWorld {
  constructor() {
    this.baseUrl = process.env.BASE_URL || 'http://127.0.0.1:5173';
    this.browser = globalThis.__LETS_ORDER_BROWSER__;
    this.page = null;
  }
}

setWorldConstructor(LetsOrderWorld);
