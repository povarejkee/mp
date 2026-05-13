import { ChangeDetectionStrategy, Component, inject, input, InputSignal } from '@angular/core';
import { AbstractControl } from '@angular/forms';
import { IConfig } from '@env/config';
import { getDataFromDB } from '@ngmd/utils/db';
import { InitializeState } from '@ngmd/utils/initializer';
import { TPasswordValidationMessage } from '@pages/account-details/modules/faster-payments/types';

import { SecurityDB } from '../../db';

@Component({
  selector: 'ng-password-messages',
  templateUrl: './password-messages.component.html',
  styleUrl: './password-messages.component.scss',
  changeDetection: ChangeDetectionStrategy.Default,
  host: {
    '[style.--bullet-img]': 'bulletImg',
    '[style.--close-img]': 'closeImg',
    '[style.--check-img]': 'checkImg',
  },
})
export class PasswordMessagesComponent {
  private initializeState: InitializeState<IConfig> = inject(InitializeState);

  public control: InputSignal<AbstractControl> = input.required();

  protected get bulletImg(): string {
    return `url(${this.initializeState.config().CDN_HOST}/storage/assets/bullet.svg)`;
  }

  protected get closeImg(): string {
    return `url(${this.initializeState.config().CDN_HOST}/storage/assets/close.svg)`;
  }

  protected get checkImg(): string {
    return `url(${this.initializeState.config().CDN_HOST}/storage/assets/check.svg)`;
  }

  protected validationMessages: TPasswordValidationMessage[] = getDataFromDB(SecurityDB, [
    'validationMessages',
  ]);
}
