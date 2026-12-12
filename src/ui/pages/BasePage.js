import { testStep, expect } from '../../common/helpers/pw';

export class BasePage {
  _url;

  constructor(page, userId = 0) {
    this.page = page;
    this.userId = userId;
  }

  async step(title, stepToRun) {
    return await testStep(title, stepToRun, this.userId);
  }

  _pageName() {
    return this.constructor.name.replace('Page', '');
  }

  url() {
    if (this._url) {
      return this._url;
    } else {
      throw Error(`The property '_url' must be implemented`);
    }
  }

  async open(directUrl = undefined) {
    await this.step(`Open ${this._pageName()} page`, async () => {
      const url = directUrl ? directUrl : this.url();
      await this.page.goto(url);
    });
  }

  async refresh() {
    await this.step(`Refresh ${this._pageName()} page`, async () => {
      await Promise.all([
        this.page.waitForResponse(response => {
          return (
            response.request().method() === 'GET' && response.status() === 200
          );
        }),
        this.page.reload(),
      ]);
    });
  }

  getCurrentPageUrl() {
    return this.page.url();
  }

  async assertOpened(url = this._url) {
    await this.step(`Assert ${this._pageName()} page is opened`, async () => {
      await this.page.waitForURL(url);
      await expect(this.page).toHaveURL(url);
    });
  }
}
