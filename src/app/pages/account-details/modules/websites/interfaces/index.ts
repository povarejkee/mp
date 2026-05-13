import { TWebsiteStatus } from '../enums';

export interface IWebsites {
  continuationToken: string;
  webSites: IWebsite[];
}

export interface IWebsite {
  createdDate: string;
  id: string;
  status: TWebsiteStatus;
  url: string;
  reason?: string;
}

export interface IWebsiteResponse {
  website: IWebsite;
}
