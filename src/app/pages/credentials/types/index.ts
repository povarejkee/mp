export type TCredential = {
  copyTestId: string;
  key: string;
  label: string;
  mask: boolean;
  valueTestId: string;
  canReset?: boolean;
  resetTestId?: string;
};

export type THints = {
  apiKey: NodeJS.Timeout | number;
  clientId: NodeJS.Timeout | number;
  signingKey: NodeJS.Timeout | number;
};

export type TCredentialKeys = 'apiKey' | 'clientId' | 'signingKey';

export type TResetableKeys = Exclude<TCredentialKeys, 'clientId'>;
