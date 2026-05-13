import { ICurrentUser } from '@core/interfaces/current-user.interface';
import { IMainBalances } from '@pages/main/interfaces';

export class RootStore {
  public isTestEnvironment: boolean = false;
  public balances: IMainBalances = null;
  public currentUser: ICurrentUser = null;
}
