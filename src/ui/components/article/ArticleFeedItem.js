import { BaseComponent } from '../BaseComponent';
import { expect } from '../../../common/helpers/pw';

export class ArticleFeedItem extends BaseComponent {
  constructor(page, userId = 0) {
    super(page, userId);
    this._articlePreviewLocator = this.page.locator('.article-preview');
  }

  articleLocatorByName(name) {
    return this._articlePreviewLocator.filter({ hasText: name });
  }

  async clickArticleByName(name) {
    await this.step(`Click on article '${name}'`, async () => {
      await this.articleLocatorByName(name).click();
    });
  }

  async assertArticleIsVisible(name) {
    await this.step(`Assert that article '${name}' is visible`, async () => {
      await expect(this.articleLocatorByName(name)).toBeVisible();
    });
  }

  async assertArticleHasTag(articleName, tagName) {
    await this.step(`Assert that article has tag '${tagName}'`, async () => {
      await expect(
        this._articlePreviewLocator(articleName).locator('.tag-list'),
      ).toContainText(tagName);
    });
  }
}
