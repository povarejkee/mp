import { IWebsite } from '../interfaces';

export class WebsitesStore {
  public websites: IWebsite[] = [];
  public continuationToken: string = null;

  public website: IWebsite = null;
}
