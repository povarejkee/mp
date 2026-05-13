import {
  ChangeDetectionStrategy,
  Component,
  computed,
  effect,
  EffectRef,
  inject,
  OnInit,
  Signal,
  TemplateRef,
  viewChild,
} from '@angular/core';
import { PortalModalService } from '@core/services/portal-modal.service';
import { ModalService, TModalConfigInput, TModalRef } from '@front/kit/modal';
import { getDataFromDB } from '@ngmd/utils/db';
import { ApiHub, useApiHub } from '@ngmd/utils/http';
import { State, useState } from '@ngmd/utils/state';
import { Store, useStore } from '@ngmd/utils/store';

import { FasterPaymentsApiHub } from './api';
import { FasterPaymentsDB } from './db';
import { FasterPaymentsStatusMap } from './enums';
import { FasterPaymentsImports, FasterPaymentsProviders } from './imports';
import { IFasterPayments } from './interfaces';
import { FasterPaymentsService } from './services/faster-payments.service';
import { FasterPaymentsState } from './state';
import { FasterPaymentsStore } from './store';

@Component({
  selector: 'ng-faster-payments',
  imports: FasterPaymentsImports,
  providers: FasterPaymentsProviders,
  templateUrl: './faster-payments.component.html',
  styleUrl: './faster-payments.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class FasterPaymentsComponent implements OnInit {
  // * Injections
  private fasterPaymentsService: FasterPaymentsService = inject(FasterPaymentsService);
  protected modalPortalService: PortalModalService = inject(PortalModalService);
  private modalService: ModalService = inject(ModalService);
  // * API
  protected apiHub$: ApiHub<FasterPaymentsApiHub> = useApiHub(FasterPaymentsApiHub);
  // * Store
  private store: Store<FasterPaymentsStore> = useStore(FasterPaymentsStore);
  // * State
  protected state: State<FasterPaymentsState> = useState(FasterPaymentsState);

  // * Computed
  protected fasterPayments: Signal<IFasterPayments> = computed(() => this.store.fasterPayments());
  // * Props
  protected fasterPaymentsStatusMap: typeof FasterPaymentsStatusMap = FasterPaymentsStatusMap;
  private readonly successRequestDialogTemplate: Signal<TemplateRef<unknown>> = viewChild(
    'successRequestDialogTemplate',
  );
  private readonly confirmCancelRequestDialogTemplate: Signal<TemplateRef<unknown>> = viewChild(
    'confirmCancelRequestDialogTemplate',
  );
  private readonly dialogConfigs: Record<string, TModalConfigInput> = getDataFromDB(
    FasterPaymentsDB,
    ['dialogs'],
  );

  private trackDialogsState: EffectRef = effect(() => {
    switch (true) {
      case this.state.showSuccessRequestDialog():
        this.openModal(
          this.successRequestDialogTemplate(),
          this.dialogConfigs['successRequestDialog'],
        );
        this.state.showSuccessRequestDialog.set(false);
        break;
      case this.state.showConfirmCancelRequestDialog():
        this.openModal(
          this.confirmCancelRequestDialogTemplate(),
          this.dialogConfigs['cancelRequestDialog'],
        );
        this.state.showConfirmCancelRequestDialog.set(false);
        break;
    }
  });

  private openModal(template: TemplateRef<unknown>, options: TModalConfigInput): void {
    const ref: TModalRef = this.modalService.show({ template }, options);

    this.modalPortalService.setModalRef(ref);
  }

  // * Hooks
  ngOnInit(): void {
    this.fasterPaymentsService.getFasterPayments();
  }

  // * Methods
  protected onSubmitRequest(): void {
    this.fasterPaymentsService.submitRequest();
  }

  protected onConfirmCancelRequest(): void {
    this.state.showConfirmCancelRequestDialog.set(true);
  }

  protected onCancelRequest(): void {
    this.fasterPaymentsService.cancelRequest();
  }
}
