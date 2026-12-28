import { BaseComponent } from "./BaseComponent";
import { expect } from '../../common/helpers/pw';

export class ArticleFeedItem extends BaseComponent {
  constructor(page, userId = 0) {
    super(page, userId);
  }

  articleItem(title) {
    return this.page.locator('.article-preview').filter({ hasText: title });
  }

  author(title) {
    return this.articleItem(title).locator('.author');
  }

  date(title) {
    return this.articleItem(title).locator('.date');
  }

  tagList(title) {
    return this.articleItem(title).locator('.tag-list li');
  }

  articleTitle(title) {
    return this.articleItem(title).locator('h1');
  }

  articleDescription(title) {
    return this.articleItem(title).locator('p');
  }

  async assertTitleIsVisible(title) {
    await this.step(`Assert article title "${title}" is visible`, async () => {
      await expect(this.articleTitle(title)).toBeVisible();
    });
  }

  async assertDescriptionText(title, description) {
    await this.step(
      `Assert article "${title}" has description "${description}"`,
      async () => {
        await expect(this.articleDescription(title)).toHaveText(description);
      },
    );
  }

  async assertAuthorName(title, authorName) {
    await this.step(
      `Assert article "${title}" has author "${authorName}"`,
      async () => {
        await expect(this.author(title)).toHaveText(authorName);
    });
  }

  async assertDateName(title, date) {
    await this.step(`Assert article "${title}" has date "${date}"`, 
      async () => {
        await expect(this.date(title)).toHaveText(date);
    });
  }

  async assertTagListName(title, tags) {
    await this.step(`Assert article "${title}" has tags "${tags}"`, 
      async () => {
        await expect(this.tagList(title)).toHaveText(tags);
    });
  }

  async clickArticleTitle(title) {
    await this.step(`Click article "${title}"`, async () => {
      await this.articleTitle(title).click();
    });
  }
}
