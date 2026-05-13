import { GetRequest, useGet } from '@ngmd/utils/http';
import { IMainBalances } from '@pages/main/interfaces';

export class MainApiHub {
  public balances$: GetRequest<IMainBalances> = useGet('@/balances');
}
