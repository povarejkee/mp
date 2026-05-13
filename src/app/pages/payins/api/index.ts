import { GetRequest, PostRequest, useGet, usePost } from '@ngmd/utils/http';
import { IBanks, IPayinDetails, IPayins } from '@pages/payins/interfaces';
import { TPayinsUrlOptions, TReportBody } from '@pages/payins/types';

export class PayinsApiHub {
  // * get
  public payins$: GetRequest<IPayins, TPayinsUrlOptions> = useGet('@/payins');
  public getPayinsDetails$: GetRequest<IPayinDetails, TPayinsUrlOptions> = useGet(
    '@/payins/{{transactionId}}',
  );
  public banks$: GetRequest<IBanks> = useGet('@/payins/banks');

  // * post
  public report$: PostRequest<TReportBody> = usePost('@/payins/createReport');
}
