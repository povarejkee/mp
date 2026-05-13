import { HttpErrorResponse } from '@angular/common/http';

export type TErrorType = {
  code: number;
  details: string;
  message: string;
  path: string;
};

export type TErrorContext = {
  error: HttpErrorResponse | TErrorType;
};
