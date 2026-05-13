export const SecurityDB = {
  validationMessages: [
    { errorKey: 'length', message: 'Between 8 and 64 characters' },
    { errorKey: 'letters', message: 'Lowercase letters, uppercase letters' },
    { errorKey: 'number', message: 'At least one number' },
    { errorKey: 'special', message: 'At least one special character' },
    { errorKey: 'reuse', message: 'Don`t reuse your current password' },
  ],
} as const;
