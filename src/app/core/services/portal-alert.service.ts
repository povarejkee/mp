import { inject, Injectable } from '@angular/core';
import { AlertService, TAlertOptions, TAlertRef } from '@front/kit/alert';

@Injectable({
  providedIn: 'root',
})
export class PortalAlertService {
  private alertService: AlertService = inject(AlertService);

  private alertRef: TAlertRef;

  public keepAlertRef(ref: TAlertRef): void {
    this.alertRef = ref;
  }

  public closeAlert(): void {
    if (this.alertRef) {
      this.alertRef.close();
      this.alertRef = null;
    }
  }

  public show(options?: TAlertOptions): TAlertRef {
    return this.alertService.show(options);
  }

  public showSuccess(options?: TAlertOptions): TAlertRef {
    return this.alertService.show({
      appearance: 'success',
      icon: 'task_alt',
      text: options?.text,
    });
  }

  public showError(options?: TAlertOptions): TAlertRef {
    return this.alertService.show({
      appearance: 'error',
      icon: 'warning_triangle',
      text: options?.text ?? 'Oops something went wrong',
    });
  }
}
