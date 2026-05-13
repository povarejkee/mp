import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  input,
  InputSignal,
  output,
  OutputEmitterRef,
  Signal,
} from '@angular/core';
import { PortalModalService } from '@core/services/portal-modal.service';
import { TDialogData } from '@core/types/dialog-data.type';
import { MODAL_DATA, TModalData } from '@front/kit/modal';

import { EnClickType } from './enums';
import { DialogImports } from './imports';

@Component({
  selector: 'ng-dialog',
  imports: DialogImports,
  templateUrl: './dialog.component.html',
  styleUrl: './dialog.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DialogComponent {
  private readonly modalData: TModalData = inject(MODAL_DATA, { optional: true });
  private readonly portalModalService: PortalModalService = inject(PortalModalService, {
    optional: true,
  });

  public config: InputSignal<TDialogData> = input(this.modalData?.payload);

  protected buttonClick: OutputEmitterRef<boolean> = output();

  protected isButtons: Signal<TDialogData> = computed(() =>
    this.config()?.buttons ? Object.keys(this.config().buttons).length > 0 : false,
  );

  protected onClick(typeClick: string): void {
    const isPositive: boolean = typeClick === EnClickType.YES;

    if (this.modalData && this.portalModalService) {
      this.portalModalService.closeModal(isPositive);
    } else {
      this.buttonClick.emit(isPositive);
    }
  }
}
