import { HttpErrorResponse } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { BrowserStorage, useBrowserStorage } from '@ngmd/utils/browser-storage';
import { ApiHub, useApiHub } from '@ngmd/utils/http';
import { Store, useRootStore } from '@ngmd/utils/store';
import { MainApiHub } from '@pages/main/api';
import { IMainBalances, IStorage } from '@pages/main/interfaces';
import { RootStore } from '@store/root.store';

@Injectable()
export class MainService {
  private apiHub$: ApiHub<MainApiHub> = useApiHub(MainApiHub);
  protected rootStore: Store<RootStore> = useRootStore();
  private browserStorage: BrowserStorage<IStorage> = useBrowserStorage();

  private getBalances(): void {
    this.apiHub$.balances$.send({
      connect: {
        next: (payload: IMainBalances) => {
          this.rootStore.balances.set(payload);
        },
        error: (error: HttpErrorResponse) => {
          console.error(error.message);
        },
      },
    });
  }

  public init(): void {
    this.getBalances();
    this.rootStore.isTestEnvironment.set(
      this.browserStorage.get('isTestEnvironment', { storage: 'sessionStorage' }),
    );
  }
}
