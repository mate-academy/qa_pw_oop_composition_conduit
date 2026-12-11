import { test } from '../../_fixtures/fixtures';
import { createArticle } from '../../../src/ui/actions/articles/createArticle';
import { signUpUser } from '../../../src/ui/actions/auth/signUpUser';
import { ExternalHomePage } from '../../../src/ui/pages/home/ExternalHomePage';
import { ExternalViewArticlePage } from '../../../src/ui/pages/article/ExternalViewArticlePage';

test.use({ contextsNumber: 2, usersNumber: 2 });

test.beforeEach(async ({ pages, users, articleWithoutTags }) => {
  await signUpUser(pages[0], users[0], 1);
  await createArticle(pages[0], articleWithoutTags, 1);
});

test('External user can open the article created by other user in the Global Feed section', async ({
  pages,
  users,
  articleWithoutTags,
}) => {
  const externalHomePage = new ExternalHomePage(pages[1], users[1]);
  const externalViewArticlePage = new ExternalViewArticlePage(
    pages[1],
    users[1],
    2,
  );
  const articleTitle = articleWithoutTags.title;

  await externalHomePage.open();
  await externalHomePage.assertOpened();
  await externalHomePage.globalFeed.open();
  await externalHomePage.refresh();

  await externalHomePage.globalFeed.assertTabLinkVisible();
  await externalHomePage.globalFeed.articleFeedItem.assertArticleIsVisible(
    articleTitle,
  );
  await externalHomePage.globalFeed.articleFeedItem.clickArticleByName(
    articleTitle,
  );
  await externalViewArticlePage.assertOpened(articleWithoutTags.url);
  await externalViewArticlePage.articleContentBlock.assertArticleTitleHasText(
    articleTitle,
  );
  await externalViewArticlePage.articleContentBlock.assertArticleAuthorNameIsVisible(
    users[1].username,
  );
});
