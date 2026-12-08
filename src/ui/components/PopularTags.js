import { BaseComponent } from './BaseComponent';
import { expect } from '../../common/helpers/pw';

export class PopularTags extends BaseComponent {
  constructor(page, userId = 0) {
    super(page, userId);
    this._popularTagsSection = this.page.locator('.sidebar .tag-list');
  }

  popularTagLocator(tagName) {
    return this._popularTagsSection.getByText(tagName);
  }

  async clickTagByName(tagName) {
    await this.step(
      `Click on ${tagName} tag in the 'Popelar Tags' section`,
      async () => {
        await this.popularTagLocator(tagName).click();
      },
    );
  }

  async assertPopularTagIsVisible(tagName) {
    await this.step(
      `Assert that ${tagName} tag is visible in the 'Popular Tags' section`,
      async () => {
        await expect(this.popularTagLocator(tagName)).toBeVisible();
      },
    );
  }
}
