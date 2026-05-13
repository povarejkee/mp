import { HttpErrorResponse } from '@angular/common/http';
import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { TErrorContext, TErrorType } from '@core/types/error.types';
import { ALERT_DATA, TAlertData } from '@front/kit/alert';
import { ModalService } from '@front/kit/modal';

import { ErrorMessageComponent } from './components/error-message/error-message.component';
import { ErrorImports } from './imports';

@Component({
  selector: 'ng-error',
  imports: ErrorImports,
  templateUrl: './error.component.html',
  styleUrl: './error.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ErrorComponent {
  private modalService: ModalService = inject(ModalService);
  protected data: TAlertData<TErrorContext> = inject(ALERT_DATA, {
    optional: true,
  });

  protected get errorMessage(): string {
    if (this.data.payload.error instanceof HttpErrorResponse) {
      return this.errorStatusMessage;
    }

    return this.data.payload.error.message;
  }

  protected get errorStatusMessage(): string {
    const error: HttpErrorResponse = this.data.payload.error as HttpErrorResponse;

    switch (error?.status) {
      case 400:
        return '400 Error. Bad request';
      case 401:
        return '401 Error. Unauthorized';
      case 403:
        return '403 Error. Access denied';
      case 404:
        return '404 Error. Not found';
      case 422:
        return '422 Error. Unprocessable entity';
      case 500:
        return '500 Error. Unexpected error';
      default:
        return `${error?.status} Error.`;
    }
  }

  protected get errorDetails(): string {
    const error: TErrorType = this.data.payload?.error as TErrorType;

    return error.details;
  }

  protected onClick(): void {
    this.modalService.show(
      {
        component: ErrorMessageComponent,
        context: { details: this.errorDetails },
      },
      { title: 'Error details', size: 'l' },
    );
  }
}
