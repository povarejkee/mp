import { inject, Injectable } from '@angular/core';
import { PortalAlertService } from '@core/services/portal-alert.service';
import { ApiHub, useApiHub } from '@ngmd/utils/http';
import { State, useState } from '@ngmd/utils/state';

import { SecurityApiHub } from '../api';
import { SecurityState } from '../state';
import { TChangePasswordBody } from '../types';

@Injectable()
export class SecurityService {
  private apiHub$: ApiHub<SecurityApiHub> = useApiHub(SecurityApiHub);
  private state: State<SecurityState> = useState(SecurityState);
  private alertService: PortalAlertService = inject(PortalAlertService);

  public changePassword(body: TChangePasswordBody): void {
    this.apiHub$.changePassword$.send(body, {
      connect: {
        next: this.afterChangePassword.bind(this),
      },
    });
  }

  private afterChangePassword(): void {
    this.state.isEditMode.set(false);
    this.alertService.showSuccess({ text: 'New password saved' });
  }
}
