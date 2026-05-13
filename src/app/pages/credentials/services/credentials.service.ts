import { inject, Injectable } from '@angular/core';
import { PortalAlertService } from '@core/services/portal-alert.service';
import { PortalModalService } from '@core/services/portal-modal.service';
import { ApiHub, useApiHub } from '@ngmd/utils/http';
import { Store, useStore } from '@ngmd/utils/store';

import { CredentialsApiHub } from '../api';
import { ICredentials } from '../interfaces';
import { CredentialsStore } from '../store';

@Injectable()
export class CredentialsService {
  private apiHub$: ApiHub<CredentialsApiHub> = useApiHub(CredentialsApiHub);
  private store: Store<CredentialsStore> = useStore(CredentialsStore);
  private portalAlertService: PortalAlertService = inject(PortalAlertService);
  private portalModalService: PortalModalService = inject(PortalModalService);

  public getCredentials(): void {
    this.apiHub$.credentials$.send({
      connect: {
        next: this.afterGetCredentials.bind(this),
      },
    });
  }

  private afterGetCredentials(payload: ICredentials): void {
    this.store.credentials.set(payload);
  }

  public resetSigningKey(): void {
    this.apiHub$.resetSigningKey$.send(null, {
      connect: {
        next: this.afterResetSigningKey.bind(this),
        error: this.afterResetError.bind(this),
      },
    });
  }

  private afterResetSigningKey(payload: Pick<ICredentials, 'signingKey'>): void {
    this.portalAlertService.showSuccess({ text: 'Signing key is updated' });
    this.portalModalService.closeModal();
    this.store.credentials.update(creds => ({ ...creds, ...payload }));
  }

  public resetApiKey(): void {
    this.apiHub$.resetApiKey$.send(null, {
      connect: {
        next: this.afterResetApiKey.bind(this),
        error: this.afterResetError.bind(this),
      },
    });
  }

  private afterResetApiKey(payload: Pick<ICredentials, 'apiKey'>): void {
    this.portalAlertService.showSuccess({ text: 'API key is updated' });
    this.portalModalService.closeModal();
    this.store.credentials.update(creds => ({ ...creds, ...payload }));
  }

  private afterResetError(): void {
    this.portalModalService.closeModal();
  }
}
