import { expect } from '../../../common/helpers/pw';
import { BaseViewArticlePage } from './BaseViewArticlePage';
import { AuthorsArticleContentBlock } from '../../components/article/AuthorsArticleContentBlock';

export class InternalViewArticlePage extends BaseViewArticlePage {
  constructor(page, userId = 0) {
    super(page, userId);
    this._authorArticleContentBlock = new AuthorsArticleContentBlock(
      this.page,
      userId,
    );
  }
}
