import { BaseComponent } from "./BaseComponent";
import { expect } from '../../common/helpers/pw';

export class PopularTags extends BaseComponent {
  constructor(page) {
    super(page);
    this.popularTagsTitle = page.getByText('Popular Tags');
    this.tagList = page.locator('.sidebar .tag-list');
  }

  tag(tagName) {
    return this.tagList.getByText(tagName, { exact: true });
  }

  async clickTag(tagName) {
    await this.step(`Click the ${tagName} in the popular tags`, async() => {
      await this.tag(tagName).click();
    });
  }

  async assertTagIsVisible(tagName) {
    await this.step(`The ${tagName} is visible`, async() => {
      await expect(this.tag(tagName)).toBeVisible();
    });
  }

  async assertTitlePopularTitleIsVisible() {
    await this.step(`Title "Popular Tags" is visible`, async () => {
      await expect(this.popularTagsTitle).toBeVisible();
    })
  }
}
