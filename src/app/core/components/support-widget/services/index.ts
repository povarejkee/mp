import { HttpErrorResponse } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { ApiHub, useApiHub } from '@ngmd/utils/http';
import { State, useState } from '@ngmd/utils/state';

import { SupportApiHub } from '../api';
import { ISupportRequest } from '../interfaces';
import { SupportWidgetState } from '../state';

@Injectable()
export class SupportWidgetService {
  private apiHub$: ApiHub<SupportApiHub> = useApiHub(SupportApiHub);

  public state: State<SupportWidgetState> = useState(SupportWidgetState);

  public sendSupportRequest(formValue: ISupportRequest): void {
    this.apiHub$.supportRequest$.send(formValue, {
      connect: {
        next: () => {
          this.handleSubmitSuccess();
        },
        error: (error: HttpErrorResponse) => {
          this.handleSubmitError(error);
        },
      },
    });
  }

  private handleSubmitSuccess(): void {
    this.state.state.patch({ dialogOpened: false, successDialogOpened: true });
  }

  private handleSubmitError(error: HttpErrorResponse): void {
    console.error('Failed to submit support request', error);
  }
}
