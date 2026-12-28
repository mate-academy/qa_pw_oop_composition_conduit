import { BaseHomePage } from './BaseHomePage';
import { TagFeedTab } from '../../components/TagFeedTab';
import { ExternalHeader } from '../../components/header/ExternalHeader';

export class ExternalHomePage extends BaseHomePage {
  constructor(page, userId = 0) {
    super(page, userId);
    this.tagFeedTab = new TagFeedTab(page, userId);
    this.header = new ExternalHeader(this.page, userId);
  }
}
