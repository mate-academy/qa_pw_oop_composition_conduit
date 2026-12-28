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

test('View an article created by another user', async ({
  articleWithoutTags,
  pages,
  users,
}) => {
  const externalHomePage = new ExternalHomePage(pages[1], 2);
  const externalViewArticlePage = new ExternalViewArticlePage(pages[1], 2);

  await externalHomePage.open(articleWithoutTags.url);

  await externalViewArticlePage.articleContentBlock
      .assertArticleTitleIsVisible(articleWithoutTags.title);
  await externalViewArticlePage.articleContentBlock
      .assertArticleTextIsVisible(articleWithoutTags.text);
  await externalViewArticlePage.articleContentBlock
      .assertArticleAuthorNameIsVisible(users[0].username);
});
