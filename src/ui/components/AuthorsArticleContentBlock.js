import { BaseArticleContentBlock } from "./BaseArticleContentBlock";

export class AuthorsArticleContentBlock extends BaseArticleContentBlock {
  constructor(page, userId = 0) {
    super(page, userId);
    this.editArticleButton = page.getByRole('link', { name: 'Edit Article' })
      .first();
    this.deleteArticleButton = page.getByRole('button', 
      { name: 'Delete Article' }).first();
  }

  async clickEditArticleButton() {
    await this.step('Click the "Edit Article" button', async () => {
      await this.editArticleButton.click();
    });
  }

  async clickDeleteArticleButton() {
    await this.step('Click the "Delete Article" button', async () => {
      await this.deleteArticleButton.click();
    });
  }
}
