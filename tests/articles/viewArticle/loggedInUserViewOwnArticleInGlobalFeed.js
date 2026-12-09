import { test } from '../../_fixtures/fixtures';
import { InternalViewArticlePage } from '../../../src/ui/pages/article/InternalViewArticlePage';
import { createArticle } from '../../../src/ui/actions/articles/createArticle';
import { signUpUser } from '../../../src/ui/actions/auth/signUpUser';

test.beforeEach(async ({ page, user, articleWithoutTags }) => {
  await signUpUser(page, user);
  await createArticle(page, articleWithoutTags);
});

test('View an article created by another user', async ({
  articleWithoutTags,
  page,
  user,
}) => {
  const internalViewArticlePage = new InternalViewArticlePage(page);

  await internalViewArticlePage.open(articleWithoutTags.url);

  await internalViewArticlePage.articleContentBlock.assertArticleTitleIsVisible(
    articleWithoutTags.title,
  );
  await internalViewArticlePage.articleContentBlock.assertArticleTextIsVisible(
    articleWithoutTags.text,
  );
  await internalViewArticlePage.articleContentBlock.assertArticleAuthorNameIsVisible(
    user.username,
  );
});
