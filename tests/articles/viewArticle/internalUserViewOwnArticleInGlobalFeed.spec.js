import { test } from '../../_fixtures/fixtures';
import { createArticle } from '../../../src/ui/actions/articles/createArticle';
import { signUpUser } from '../../../src/ui/actions/auth/signUpUser';

test.beforeEach(async ({ page, user, articleWithoutTags }) => {
  await signUpUser(page, user);
  await createArticle(page, articleWithoutTags);
});

test('Internal user view their own article in Global Feed', async ({
  internalHomePage,
  articleWithoutTags,
  internalViewArticlePage,
  user,
}) => {
  const articleTitle = articleWithoutTags.title;

  await internalHomePage.open();
  await internalHomePage.globalFeed.open();
  await internalHomePage.globalFeed.articleFeedItem.assertArticleIsVisible(
    articleTitle,
  );
  await internalHomePage.globalFeed.articleFeedItem.clickArticleByName(
    articleTitle,
  );
  await internalViewArticlePage.articleContentBlock.assertArticleTitleHasText(
    articleTitle,
  );
  await internalViewArticlePage.articleContentBlock.assertArticleAuthorNameIsVisible(
    user.username,
  );
});
