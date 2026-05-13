import { inject, Injectable } from '@angular/core';
import { PortalAlertService } from '@core/services/portal-alert.service';
import { ApiHub, useApiHub } from '@ngmd/utils/http';
import { State, useState } from '@ngmd/utils/state';
import { Store, useStore } from '@ngmd/utils/store';
import { IContactInformation } from '@pages/account-details/interfaces';
import { AccountDetailsStore } from '@pages/account-details/store';

import { GeneralApiHub } from '../api';
import { GeneralState } from '../state';

@Injectable()
export class GeneralService {
  private apiHub$: ApiHub<GeneralApiHub> = useApiHub(GeneralApiHub);
  private accountDetailsStore: Store<AccountDetailsStore> = useStore(AccountDetailsStore);
  private state: State<GeneralState> = useState(GeneralState);
  private alertService: PortalAlertService = inject(PortalAlertService);

  public updateContactInfo(contactInformation: IContactInformation): void {
    this.apiHub$.patchContactInfo$.send(
      { contactInformation },
      {
        connect: {
          next: this.afterUpdateContactInfo.bind(this, contactInformation),
        },
      },
    );
  }

  private afterUpdateContactInfo(contactInformation: IContactInformation): void {
    this.accountDetailsStore.accountDetails.update(accountDetails => ({
      ...accountDetails,
      contactInformation,
    }));

    this.state.isEditMode.set(false);

    this.alertService.showSuccess({ text: 'Changes saved' });
  }
}
