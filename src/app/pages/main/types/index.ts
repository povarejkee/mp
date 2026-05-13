import { TMenuItem } from '@front/kit/menu';

export type TAppMenuItem = TMenuItem & {
  meta?: {
    balanceType: TBalanceType;
  };
};

export type TBalanceType = 'payins' | 'payouts';
