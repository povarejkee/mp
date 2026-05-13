export interface IMainBalances {
  currency: string;
  payins: IPayinsBalance;
  payouts: number;
}

export interface IStorage {
  isTestEnvironment: boolean;
}

export interface IPayinsBalance {
  availableBalance: number;
  netPayinsToday: number;
}
