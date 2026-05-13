import { GetRequest, PatchRequest, useGet, usePatch } from '@ngmd/utils/http';

import { IFasterPaymentsResponse } from '../interfaces';

export class FasterPaymentsApiHub {
  public fasterPayments$: GetRequest<IFasterPaymentsResponse> = useGet(
    '@/account-details/faster-payments',
  );

  public submitRequest$: PatchRequest<void> = usePatch('@/account-details/faster-payments/submit');
  public cancelRequest$: PatchRequest<void> = usePatch('@/account-details/faster-payments/cancel');
}
