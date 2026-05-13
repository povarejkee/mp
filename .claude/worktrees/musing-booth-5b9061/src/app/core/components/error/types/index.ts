export type TErrors = {
  errors: TErrorData[];
};

export type TErrorData = {
  code: string;
  details: string;
  message: string;
  path: string;
};
