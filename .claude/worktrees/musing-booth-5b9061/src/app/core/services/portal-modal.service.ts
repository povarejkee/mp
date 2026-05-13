import { inject, Injectable, Injector } from '@angular/core';
import { DialogComponent } from '@core/components/dialog/dialog.component';
import { DialogDB } from '@core/db/dialog.db';
import { TDialogConfig } from '@core/db/types/dialog-db.types';
import { ModalService, TModalConfigInput, TModalContent, TModalRef } from '@front/kit/modal';
import { getDataFromDB } from '@ngmd/utils/db';
import { isNotNullish } from '@ngmd/utils/handlers';
import { map, Observable, take } from 'rxjs';

@Injectable()
export class PortalModalService {
  private modalRef: TModalRef;
  private modalService: ModalService = inject(ModalService);
  private result: boolean = null;
  private discardChangesConfig: TDialogConfig = getDataFromDB(DialogDB, [
    'discardChangesDialogConfiguration',
  ]);

  public setModalRef(ref: TModalRef): void {
    this.modalRef = ref;
    this.result = null;
  }

  public openDiscardChanges(injector: Injector): Observable<boolean> {
    const content: TModalContent = {
      component: DialogComponent,
      context: this.discardChangesConfig,
      injector,
    };
    const config: TModalConfigInput = {
      size: 's',
      title: this.discardChangesConfig.title,
      text: this.discardChangesConfig.text,
    };

    return this.openModal(content, config);
  }

  public openModal(content: TModalContent, config: TModalConfigInput): Observable<boolean> {
    const ref: TModalRef = this.modalService.show(content, config);

    this.setModalRef(ref);

    return ref.afterClosed.pipe(
      take(1),
      map((): boolean => this.getResult()),
    );
  }

  public closeModal(result?: boolean): void {
    if (this.modalRef) {
      if (isNotNullish(result)) {
        this.result = result;
      }

      this.modalRef.close();
      this.modalRef = null;
    }
  }

  public getResult(): boolean {
    return Boolean(this.result);
  }
}
