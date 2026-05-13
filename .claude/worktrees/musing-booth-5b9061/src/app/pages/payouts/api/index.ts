import { GetRequest, PostRequest, useGet, usePost } from '@ngmd/utils/http';

import { IPayoutById, IPayouts } from '../interfaces';
import { TPayoutByIdUrlOptions, TReportBody } from '../types';

export class PayoutsApiHub {
  public payouts$: GetRequest<IPayouts> = useGet('@/payouts');
  public payoutById$: GetRequest<IPayoutById, TPayoutByIdUrlOptions> =
    useGet('@/payouts/{{payoutId}}');

  public report$: PostRequest<TReportBody> = usePost('@/payouts/createReport');
}
