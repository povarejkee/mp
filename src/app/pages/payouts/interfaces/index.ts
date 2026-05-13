import { TPayoutStatus } from '../types';

export interface IPayoutById {
  payout: TPayout;
  reversalInfo: TReversalInfo;
}

export type TPayout = {
  amount: number;
  bankReference: string;
  beneficiaryName: string;
  createdDate: Date;
  currency: string;
  declineReason: string;
  executionDate: Date;
  fee: number;
  iban: string;
  merchantLegalName: string;
  orderId: string;
  payoutId: string;
  status: TPayoutStatus;
};

export interface IPayouts {
  continuationToken: string;
  payouts: TPayout[];
}

export type TReversalInfo = {
  amount: number;
  bankReference: string;
  bankTransactionId: string;
  currency: string;
  id: string;
  remitterIban: string;
  remitterName: string;
  reversalDate: string;
};

export type TGenericDetail<T> = {
  fieldName: keyof T;
  title: string;
  template?: string;
};
