import {
  HttpErrorResponse,
  HttpEvent,
  HttpHandler,
  HttpInterceptor,
  HttpRequest,
} from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { FormGroup } from '@angular/forms';
import { ErrorComponent } from '@core/components/error/error.component';
import { ValidationBusService } from '@core/services/validation-bus.service';
import { SHOW_ERROR_ALERT, VALIDATION_FORM } from '@core/tokens/http-context.token';
import { TErrorContext, TErrorType } from '@core/types/error.types';
import { TValidationResponse } from '@core/types/validation-error.types';
import { AlertService } from '@front/kit/alert';
import { Observable, throwError } from 'rxjs';
import { catchError } from 'rxjs/operators';

@Injectable()
export class HttpErrorInterceptor implements HttpInterceptor {
  private alertService: AlertService = inject(AlertService);
  private validationBus: ValidationBusService = inject(ValidationBusService);

  intercept(request: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {
    return next.handle(request).pipe(
      catchError((error: HttpErrorResponse) => {
        if (request.context.get(SHOW_ERROR_ALERT)) {
          this.handleError(error);
        }

        // mapping form errors
        if (error.status === 400 && error.error?.errors) {
          const response: TValidationResponse = error.error as TValidationResponse;
          const form: FormGroup = request.context.get(VALIDATION_FORM);

          this.validationBus.broadcast(response.errors, form);
        }

        return throwError(() => error);
      }),
    );
  }

  private handleError(error: HttpErrorResponse): void {
    if (this.hasErrorsArray(error)) {
      this.showErrors(error.error.errors);

      return;
    }

    this.showSingleError(error);
  }

  private hasErrorsArray(error: HttpErrorResponse): boolean {
    return Array.isArray(error?.error?.errors);
  }

  private showErrors(errors: TErrorType[]): void {
    errors.forEach((error: TErrorType) => {
      this.showErrorAlert({ error });
    });
  }

  private showSingleError(error: HttpErrorResponse): void {
    this.showErrorAlert({ error });
  }

  private showErrorAlert(context: TErrorContext): void {
    this.alertService.show({
      content: {
        component: ErrorComponent,
        context,
      },
      closable: true,
      autoClose: null,
      appearance: 'error',
      icon: 'warning_triangle',
    });
  }
}
