import { inject, Injectable } from '@angular/core';
import { PortalAlertService } from '@core/services/portal-alert.service';
import { PortalModalService } from '@core/services/portal-modal.service';
import { ApiHub, useApiHub } from '@ngmd/utils/http';
import { State, useState } from '@ngmd/utils/state';
import { Store, useStore } from '@ngmd/utils/store';

import { FasterPaymentsApiHub } from '../api';
import { FasterPaymentsStatusMap } from '../enums';
import { IFasterPaymentsResponse } from '../interfaces';
import { FasterPaymentsState } from '../state';
import { FasterPaymentsStore } from '../store';

@Injectable()
export class FasterPaymentsService {
  public apiHub$: ApiHub<FasterPaymentsApiHub> = useApiHub(FasterPaymentsApiHub);
  private store: Store<FasterPaymentsStore> = useStore(FasterPaymentsStore);
  private state: State<FasterPaymentsState> = useState(FasterPaymentsState);
  private alertService: PortalAlertService = inject(PortalAlertService);
  protected modalPortalService: PortalModalService = inject(PortalModalService);

  public getFasterPayments(): void {
    this.apiHub$.fasterPayments$.send({
      connect: {
        next: this.afterGetFasterPayments.bind(this),
      },
    });
  }

  private afterGetFasterPayments(payload: IFasterPaymentsResponse): void {
    this.store.fasterPayments.set(payload.fasterPayments);
  }

  public submitRequest(): void {
    this.apiHub$.submitRequest$.send(null, {
      connect: {
        next: this.afterSubmitRequest.bind(this),
        finalize: this.afterSubmitRequestFinalize.bind(this),
      },
    });
  }

  private afterSubmitRequest(): void {
    this.store.fasterPayments.set({
      status: FasterPaymentsStatusMap.requested,
      data: null,
    });
  }

  private afterSubmitRequestFinalize(): void {
    this.state.showSuccessRequestDialog.set(true);
  }

  public cancelRequest(): void {
    this.apiHub$.cancelRequest$.send(null, {
      connect: {
        next: this.afterCancelRequest.bind(this),
        finalize: this.afterCancelRequestFinalize.bind(this),
      },
    });
  }

  private afterCancelRequest(): void {
    this.store.fasterPayments.set({
      status: FasterPaymentsStatusMap.notSet,
      data: null,
    });

    this.alertService.showSuccess({ text: 'Request cancelled' });
  }

  private afterCancelRequestFinalize(): void {
    this.state.showConfirmCancelRequestDialog.set(false);
    this.modalPortalService.closeModal();
  }
}
