import { test } from '../../_fixtures/fixtures';
import { createArticle } from '../../../src/ui/actions/articles/createArticle';
import { signUpUser } from '../../../src/ui/actions/auth/signUpUser';

test.beforeEach(async ({ page, user, articleWithOneTag }) => {
  await signUpUser(page, user);
  await createArticle(page, articleWithOneTag);
});

test('Internal user find their own article by Tag from the Popular tags section and view in the Tag Feed', async ({
  internalHomePage,
  articleWithOneTag,
  internalViewArticlePage,
  user,
}) => {
  const tagName = articleWithOneTag.tags[0];
  const articleTitleName = articleWithOneTag.title;

  await internalHomePage.open();
  await internalHomePage.popularTags.assertPopularTagIsVisible(tagName);
  await internalHomePage.popularTags.clickTagByName(tagName);
  await internalHomePage.tagFeedTab.assertTagFeedNameIsVisible(tagName);
  await internalHomePage.tagFeedTab.articleFeedItem.assertArticleIsVisible(
    articleTitleName,
  );
  await internalHomePage.tagFeedTab.articleFeedItem.clickArticleByName(
    articleTitleName,
  );
  await internalViewArticlePage.articleContentBlock.assertArticleTitleHasText(
    articleTitleName,
  );
  await internalViewArticlePage.articleContentBlock.assertArticleAuthorNameIsVisible(
    user.username,
  );
});
