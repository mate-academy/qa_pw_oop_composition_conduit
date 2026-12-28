import { BaseComponent } from "./BaseComponent";
import { ArticleFeedItem } from "./ArticleFeedItem";
import { expect } from '../../common/helpers/pw';

export class TagFeedTab extends BaseComponent {
  constructor(page, userId = 0) {
    super(page, userId);

    this.articleFeedItem = new ArticleFeedItem(page, userId);
    this.feedToggle = page.locator('.feed-toggle');
  }

  tab(tagName) {
    return this.feedToggle.getByRole('link', { name: `# ${tagName}` });
  }

  async assertTabIsVisible(tagName) {
    await this.step(`Assert "# ${tagName}" tab is visible`, async () => {
      await expect(this.tab(tagName)).toBeVisible();
    });
  }

  async assertTabIsActive(tagName) {
    await this.step(`Assert "# ${tagName}" tab is active`, async () => {
      await expect(this.tab(tagName)).toHaveClass(/active/);
    });
  }
}