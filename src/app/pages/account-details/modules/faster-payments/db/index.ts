import { TModalConfigInput } from '@front/kit/modal';

import { IFasterPayments } from '../interfaces';
import { TFasterPaymentsInfoDataMapper } from '../types';

export const FasterPaymentsDB = {
  data: {
    globalTransferLimit: {
      title: 'Global Transfer Limit',
      description: 'Maximum combined amount allowed for all faster transactions',
      valueMapper: (value: number): string => `€${value.toFixed(2)}`,
    },
    eligibilityThreshold: {
      title: 'Eligibility threshold',
      description: 'Minimum verified turnover required to activate the feature for a user.',
      valueMapper: (value: number): string => `€${value.toFixed(2)}`,
    },
    reviewPeriod: {
      title: 'Review period',
      description: 'Time frame used to assess user activity.',
      valueMapper: (value: number): string => `Last ${value} days`,
    },
    usageShare: {
      title: 'Usage share',
      description: 'Portion of their monthly activity allowed for faster transfers.',
      valueMapper: (value: number): string => `${value}%`,
    },
    transferCap: {
      title: 'Transfer cap',
      description: 'Upper boundary for funds a single customer can process.',
      valueMapper: (value: number): string => `€${value.toFixed(2)}`,
    },
  },
  dialogs: {
    successRequestDialog: {
      title: 'Request sent',
      text: 'Your request has been successfully submitted. Our team will contact you via email shortly.',
      size: 'm',
    },
    cancelRequestDialog: {
      title: 'Are you sure you want to cancel your request?',
      text: 'Your Faster Payments request will be withdrawn. You can re-submit it later if needed.',
      size: 's',
    },
  },
} as const satisfies {
  data: Record<keyof IFasterPayments['data'], TFasterPaymentsInfoDataMapper>;
  dialogs: Record<string, TModalConfigInput>;
};
