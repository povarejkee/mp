import { ConnectedPosition } from '@angular/cdk/overlay';
import {
  ChangeDetectionStrategy,
  Component,
  computed,
  DestroyRef,
  effect,
  EffectRef,
  inject,
  Signal,
  TemplateRef,
  viewChild,
} from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { EnUserRole } from '@core/enums/user-role.enum';
import { PortalModalService } from '@core/services/portal-modal.service';
import { ISelectOption } from '@front/form/form-select';
import { ModalService, TModalRef } from '@front/kit/modal';
import { getDataFromDB } from '@ngmd/utils/db';
import { ApiHub, useApiHub } from '@ngmd/utils/http';
import { State, useState } from '@ngmd/utils/state';
import { Store, useRootStore } from '@ngmd/utils/store';
import { RootStore } from '@store/root.store';

import { SupportApiHub } from './api';
import { SupportWidgetDB } from './db';
import { SupportWidgetImports, SupportWidgetProviders } from './imports';
import { SupportWidgetService } from './services';
import { SupportWidgetState } from './state';
import { TSupportForm } from './types';

@Component({
  selector: 'ng-support-widget',
  templateUrl: './support-widget.component.html',
  styleUrl: './support-widget.component.scss',
  imports: SupportWidgetImports,
  providers: SupportWidgetProviders,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SupportWidgetComponent {
  // * ViewChild
  private supportDialogTpl: Signal<TemplateRef<unknown>> = viewChild('supportDialogTpl');
  private successDialogTpl: Signal<TemplateRef<unknown>> = viewChild('successDialogTpl');

  // * Injections
  protected readonly supportWidgetService: SupportWidgetService = inject(SupportWidgetService);
  private modalService: ModalService = inject(ModalService);
  private portalModalService: PortalModalService = inject(PortalModalService);
  private destroyRef: DestroyRef = inject(DestroyRef);

  // * State
  protected readonly state: State<SupportWidgetState> = useState(SupportWidgetState);
  // * API
  protected readonly apiHub$: ApiHub<SupportApiHub> = useApiHub(SupportApiHub);
  private readonly rootStore: Store<RootStore> = useRootStore();

  // * Props

  protected supportTopics: Signal<ISelectOption<string>[]> = computed(() => {
    const isAdmin: boolean = this.rootStore.currentUser()?.role === EnUserRole.ADMIN;

    const topics: ISelectOption<string>[] = getDataFromDB(SupportWidgetDB, [
      isAdmin ? 'adminTopics' : 'supportTopics',
    ]);

    return topics;
  });

  protected readonly maxTextLength: number = 1000;

  protected readonly widgetPos: ConnectedPosition[] = [
    {
      originX: 'start',
      originY: 'top',
      overlayX: 'end',
      overlayY: 'bottom',
      offsetX: 20,
      offsetY: 20,
    },
  ];

  protected readonly supportForm: FormGroup<TSupportForm> = new FormGroup<TSupportForm>({
    topic: new FormControl<string>(undefined, [Validators.required]),
    text: new FormControl<string>(null, [
      Validators.required,
      Validators.minLength(3),
      Validators.maxLength(1000),
    ]),
  });

  // * Effects
  private trackDialogClosing: EffectRef = effect(() => {
    if (!this.state.dialogOpened() && this.supportForm.dirty) {
      this.resetForm();
    }
  });

  private trackSuccessDialogOpening: EffectRef = effect(() => {
    if (this.state.successDialogOpened()) {
      this.portalModalService.closeModal();
      this.openSuccessDialog();
    }
  });

  protected openSupportDialog(): void {
    this.state.widgetOpened.set(false);
    this.state.dialogOpened.set(true);

    const modalRef: TModalRef = this.modalService.show(
      { template: this.supportDialogTpl() },
      { title: 'We are here for you 24/7', closeOnBackdropClick: false },
    );

    modalRef.afterClosed.pipe(takeUntilDestroyed(this.destroyRef)).subscribe(() => {
      this.state.dialogOpened.set(false);
    });

    this.portalModalService.setModalRef(modalRef);
  }

  private openSuccessDialog(): void {
    const modalRef: TModalRef = this.modalService.show(
      {
        template: this.successDialogTpl(),
      },
      {
        size: 's',
        title: 'Request sent ✓',
      },
    );

    modalRef.afterClosed.pipe(takeUntilDestroyed(this.destroyRef)).subscribe(() => {
      this.state.successDialogOpened.set(false);
    });
  }

  protected closeWidget(): void {
    this.state.widgetOpened.set(false);
  }

  protected submitSupportRequest(): void {
    if (this.supportForm.invalid || this.apiHub$.supportRequest$.loading()) {
      this.supportForm.markAllAsTouched();

      return;
    }

    this.supportWidgetService.sendSupportRequest(this.supportForm.getRawValue());
  }

  private resetForm(): void {
    this.supportForm.reset();
    this.supportForm.markAsPristine();
    this.supportForm.markAsUntouched();
  }
}
