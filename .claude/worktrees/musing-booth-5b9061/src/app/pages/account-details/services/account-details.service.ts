import { Injectable } from '@angular/core';
import { ApiHub, useApiHub } from '@ngmd/utils/http';
import { Store, useStore } from '@ngmd/utils/store';

import { AccountDetailsApiHub } from '../api';
import { IAccountDetails } from '../interfaces';
import { AccountDetailsStore } from '../store';

@Injectable()
export class AccountDetailsService {
  private apiHub$: ApiHub<AccountDetailsApiHub> = useApiHub(AccountDetailsApiHub);
  private store: Store<AccountDetailsStore> = useStore(AccountDetailsStore);

  public getAccountDetails(): void {
    this.apiHub$.accountDetails$.send({
      connect: {
        next: this.afterGetAccountDetails.bind(this),
      },
    });
  }

  private afterGetAccountDetails(payload: IAccountDetails): void {
    this.store.accountDetails.set(payload);
  }
}
