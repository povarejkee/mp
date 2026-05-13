import {
  DeleteRequest,
  GetRequest,
  PostRequest,
  UrlOptions,
  useDelete,
  useGet,
  usePost,
} from '@ngmd/utils/http';

import { IWebsiteResponse, IWebsites } from '../interfaces';
import { TParams, TQueryParams } from '../types';

export class WebsitesApiHub {
  public getWebsites$: GetRequest<IWebsites, UrlOptions<null, TQueryParams>> = useGet('@/websites');
  public getWebsite$: GetRequest<IWebsiteResponse, UrlOptions<TParams, TQueryParams>> = useGet(
    '@/websites/{{websiteId}}',
  );

  public deleteWebsite$: DeleteRequest<UrlOptions<TParams>> = useDelete('@/websites/{{websiteId}}');

  public postWebsite$: PostRequest<unknown, IWebsiteResponse> = usePost('@/websites');
}
