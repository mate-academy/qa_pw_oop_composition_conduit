import { BaseComponent } from './BaseComponent';
import { expect } from '../../common/helpers/pw';
import { ArticleFeedItem } from './article/ArticleFeedItem';

export class TagFeedTab extends BaseComponent {
  constructor(page, userId = 0) {
    super(page, userId);
    this.feedToggleBar = this.page.locator('.feed-toggle');
    this.articleFeedItem = new ArticleFeedItem(this.page, userId);
  }

  async assertTagFeedNameIsVisible(tagName) {
    await this.step(
      `Assert tag feed name '${tagName}' is visible`,
      async () => {
        await expect(this.feedToggleBar.getByText(tagName)).toBeVisible();
      },
    );
  }
}
