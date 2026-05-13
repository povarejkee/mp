import { TFasterPaymentsStatus } from '../enums';

export interface IFasterPayments {
  status: TFasterPaymentsStatus;
  data?: {
    eligibilityThreshold: number;
    globalTransferLimit: number;
    reviewPeriod: number;
    transferCap: number;
    usageShare: number;
  };
}

export interface IFasterPaymentsResponse {
  fasterPayments: IFasterPayments;
}
