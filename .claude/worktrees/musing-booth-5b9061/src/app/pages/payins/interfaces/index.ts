export interface IPayins {
  continuationToken: string;
  payins: TPayin[];
}

export interface IBanks {
  banks: TBank[];
}

export type TPayin = {
  amount: number;
  bankId: string;
  bankReference: string;
  bankTransactionId: string;
  createdDate: Date;
  currency: string;
  declineReason: string;
  orderId: string;
  settledDate: Date;
  settlementAmount: number;
  status: TPayinStatus;
  transactionId: string;
  type: TPayinType;
};

export type TPayinStatus = 'Failed' | 'Pending' | 'Processing' | 'Sent' | 'Success';
export type TPayinType = 'Purchase' | 'Refund';

export type TBank = {
  bankId: string;
  countryCode: string;
  iconId: string;
  name: string;
};

export interface IPayinDetails {
  payment: {
    amount: number;
    bankId: string;
    bankTransactionId: string;
    createdDate: Date;
    currency: string;
    customerEmail: string;
    customerId: string;
    declineReason: string;
    orderId: string;
    reference: string;
    settlementAmount: number;
    settlementDate: Date;
    status: TPayinStatus;
    transactionId: string;
    type: TPayinType;
    userAgent: string;
  };
}
