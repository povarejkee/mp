export type TFasterPaymentsInfoDataMapper = {
  description: string;
  title: string;
  valueMapper: (value: number) => string;
};

type TAlias = TFasterPaymentsInfoDataMapper;

export type TFasterPaymentsData = {
  description: TAlias['description'];
  title: TAlias['title'];
  value: ReturnType<TAlias['valueMapper']>;
};

export type TPasswordValidationMessage = {
  errorKey: string;
  message: string;
};
