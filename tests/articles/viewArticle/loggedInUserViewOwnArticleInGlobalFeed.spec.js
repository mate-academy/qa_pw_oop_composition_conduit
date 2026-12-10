import { test } from '../../_fixtures/fixtures';
import { createArticle } from '../../../src/ui/actions/articles/createArticle';
import { signUpUser } from '../../../src/ui/actions/auth/signUpUser';

test.beforeEach(async ({ page, user, articleWithoutTags }) => {
  await signUpUser(page, user);
  await createArticle(page, articleWithoutTags);
});

test('Logged in user view their own article in Global Feed', async ({
  internalHomePage,
  articleWithoutTags,
  internalViewArticlePage,
  user,
}) => {
  await internalHomePage.open();
  await internalHomePage.globalFeed.open();
  await internalHomePage.globalFeed.articleFeedItem.assertArticleIsVisible(
    articleWithoutTags.title,
  );
  await internalHomePage.globalFeed.articleFeedItem.clickArticleByName(
    articleWithoutTags.title,
  );
  await internalViewArticlePage.articleContentBlock.assertArticleTitleIsVisible(
    articleWithoutTags.title,
  );
  await internalViewArticlePage.articleContentBlock.assertArticleAuthorNameIsVisible(
    user.username,
  );
});
