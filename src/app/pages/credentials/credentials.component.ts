import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  OnDestroy,
  OnInit,
  Signal,
  signal,
  TemplateRef,
  viewChild,
  WritableSignal,
} from '@angular/core';
import { PortalModalService } from '@core/services/portal-modal.service';
import { TModalConfigInput } from '@front/kit/modal';
import { getDataFromDB } from '@ngmd/utils/db';
import { ApiHub, useApiHub } from '@ngmd/utils/http';
import { Store, useRootStore, useStore } from '@ngmd/utils/store';
import { RootStore } from '@store/root.store';

import { CredentialsApiHub } from './api';
import { CredentialsComponentDB } from './db';
import { CredentialsImports, CredentialsProviders } from './imports';
import { ICredentials } from './interfaces';
import { CredentialsService } from './services/credentials.service';
import { CredentialsStore } from './store';
import { TCredential, TCredentialKeys, THints, TResetableKeys } from './types';

@Component({
  selector: 'ng-credentials',
  imports: CredentialsImports,
  providers: CredentialsProviders,
  templateUrl: './credentials.component.html',
  styleUrl: './credentials.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CredentialsComponent implements OnInit, OnDestroy {
  private resetDialogTpl: Signal<TemplateRef<unknown>> = viewChild('resetDialogTpl');

  private credentialsService: CredentialsService = inject(CredentialsService);
  private apiHub$: ApiHub<CredentialsApiHub> = useApiHub(CredentialsApiHub);
  private store: Store<CredentialsStore> = useStore(CredentialsStore);
  protected portalModalService: PortalModalService = inject(PortalModalService);
  protected rootStore: Store<RootStore> = useRootStore();

  private resetModalConfigInput: TModalConfigInput = getDataFromDB(CredentialsComponentDB, [
    'resetDialog',
  ]);

  protected credentialList: TCredential[] = getDataFromDB(CredentialsComponentDB, [
    'credentialList',
  ]);

  protected credentials: Signal<ICredentials> = computed(() => {
    return this.store.credentials();
  });

  protected resetLoading: Signal<boolean> = computed(() => {
    return this.apiHub$.resetApiKey$.loading() || this.apiHub$.resetSigningKey$.loading();
  });

  protected hints: WritableSignal<THints> = signal({
    apiKey: null,
    signingKey: null,
    clientId: null,
  });

  ngOnInit(): void {
    this.credentialsService.getCredentials();
  }

  ngOnDestroy(): void {
    const hints: THints = this.hints();

    Object.keys(hints).forEach(key => {
      clearTimeout(hints[key]);
    });
  }

  protected onCopy(hintType: TCredentialKeys): void {
    const hints: THints = this.hints();

    if (hints[hintType]) {
      clearTimeout(hints[hintType]);
    }

    hints[hintType] = setTimeout(() => {
      this.hints.update(old => ({
        ...old,
        [hintType]: null,
      }));
    }, 3000);

    this.hints.set(hints);
  }

  protected onOpenResetModal(hintType: TResetableKeys): void {
    this.portalModalService
      .openModal(
        { template: this.resetDialogTpl(), context: { hintType } },
        this.resetModalConfigInput,
      )
      .subscribe();
  }

  protected onReset(hintType: TResetableKeys): void {
    switch (hintType) {
      case 'apiKey':
        this.credentialsService.resetApiKey();
        break;
      case 'signingKey':
        this.credentialsService.resetSigningKey();
        break;
    }
  }
}
