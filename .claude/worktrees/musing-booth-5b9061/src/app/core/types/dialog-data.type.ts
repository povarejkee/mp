import { TButtonAppearance, TButtonSize, TButtonView } from '@front/kit/button';
import { TModalConfigInput } from '@front/kit/modal';

type TButton = {
  appearance: TButtonAppearance;
  text: string;
  iconRight?: string;
  size?: TButtonSize;
  view?: TButtonView;
};

export type TDialogData = TModalConfigInput & {
  buttons?: {
    no?: TButton;
    yes?: TButton;
  };
};
