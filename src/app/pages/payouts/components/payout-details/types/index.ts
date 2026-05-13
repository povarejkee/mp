import { TPayout, TReversalInfo } from '../../../interfaces';

export type TPayoutDetails = {
  fieldName: keyof TPayout;
  title: string;
  template?: string;
};

export type TReversalDetails = {
  fieldName: keyof TReversalInfo;
  title: string;
  template?: string;
};
