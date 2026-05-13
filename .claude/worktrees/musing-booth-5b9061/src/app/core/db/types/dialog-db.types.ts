import { TDialogData } from '@core/types/dialog-data.type';

export type TDialogConfig = TDialogData & {
  text: string;
  title: string;
};

export type TDialogDB = {
  discardChangesDialogConfiguration: TDialogConfig;
};
