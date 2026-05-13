import { GetRequest, useGet } from '@ngmd/utils/http';

import { IAccountDetails } from '../interfaces';

export class AccountDetailsApiHub {
  public accountDetails$: GetRequest<IAccountDetails> = useGet('@/account-details/general');
}
