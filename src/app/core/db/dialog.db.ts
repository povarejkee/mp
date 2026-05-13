import { TDialogConfig } from './types/dialog-db.types';

export const DialogDB = {
  discardChangesDialogConfiguration: {
    title: 'Discard changes',
    size: 's',
    text: 'You have unsaved edits. If you continue, your changes will be lost. Are you sure you want to proceed?',
    buttons: {
      no: {
        appearance: 'outline',
        text: 'Continue editing',
      },
      yes: {
        appearance: 'filled',
        view: 'negative',
        text: 'Discard changes',
      },
    },
  } satisfies TDialogConfig,
};
