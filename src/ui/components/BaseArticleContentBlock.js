import { BaseComponent } from "./BaseComponent";

export class BaseArticleContentBlock extends BaseComponent {
  constructor(page, userId = 0) {
    super(page, userId);
  }

  authorLinkInArticleHeader(username) {
    return this.page.getByRole('link', { name: username, exact: true }).first();
  }

  tagListItem(tagName) {
    return this.page.getByRole('listitem').filter({ hasText: tagName });
  }
}
