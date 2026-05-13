import { TModalConfigInput } from '@front/kit/modal';

import { TCredential } from '../types';

export const CredentialsComponentDB = {
  credentialList: [
    {
      label: 'API key',
      key: 'apiKey',
      copyTestId: 'copy-api-key-btn',
      resetTestId: 'reset-api-key-btn',
      valueTestId: 'api-key-value',
      mask: false,
      canReset: true,
    },
    {
      label: 'Signing key',
      key: 'signingKey',
      copyTestId: 'copy-signing-key-btn',
      resetTestId: 'reset-signing-key-btn',
      valueTestId: 'signing-key-value',
      mask: true,
      canReset: true,
    },
    {
      label: 'Client ID',
      key: 'clientId',
      copyTestId: 'copy-client-id-btn',
      valueTestId: 'client-id-value',
      mask: false,
    },
  ],
  resetDialog: {
    title: 'Reset Credentials?',
    text: 'This action will invalidate your current credentials. Any services using them will lose access until updated.',
    size: 'm',
  },
} as const satisfies {
  credentialList: TCredential[];
  resetDialog: TModalConfigInput;
};
