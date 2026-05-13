import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  effect,
  EffectRef,
  inject,
  Injector,
  OnInit,
  signal,
  WritableSignal,
} from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MaskBuilder } from '@core/classes/mask-builder.class';
import { unstrictDeepEqual } from '@core/helpers/deep-equal';
import { CoreValidators } from '@core/modules/form/classes/core-validators.class';
import { PatternValidators } from '@core/modules/form/constants/validation-patterns.constants';
import { PortalModalService } from '@core/services/portal-modal.service';
import { MaskitoOptions } from '@maskito/core';
import { updateValueAndValidity } from '@ngmd/utils/form';
import { ApiHub, useApiHub } from '@ngmd/utils/http';
import { State, useState } from '@ngmd/utils/state';
import { Store, useStore } from '@ngmd/utils/store';
import { IContactInformation } from '@pages/account-details/interfaces';
import { AccountDetailsStore } from '@pages/account-details/store';
import { Observable, of } from 'rxjs';

import { GeneralApiHub } from '../../api';
import { GeneralService } from '../../services/general.service';
import { GeneralState } from '../../state';
import { ContactInfoImports, ContactInfoProviders } from './imports';

@Component({
  selector: 'ng-contact-info',
  imports: ContactInfoImports,
  providers: ContactInfoProviders,
  templateUrl: './contact-info.component.html',
  styleUrls: ['./contact-info.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ContactInfoComponent implements OnInit {
  // * Injections
  private fb: FormBuilder = inject(FormBuilder);
  private destroyRef: DestroyRef = inject(DestroyRef);
  private generalService: GeneralService = inject(GeneralService);
  protected portalModalService: PortalModalService = inject(PortalModalService);
  protected injector: Injector = inject(Injector);

  // * API
  protected apiHub$: ApiHub<GeneralApiHub> = useApiHub(GeneralApiHub);

  // * Store
  private accountDetailsStore: Store<AccountDetailsStore> = useStore(AccountDetailsStore);

  // * State
  protected state: State<GeneralState> = useState(GeneralState);

  // * Props
  protected form: FormGroup;

  private strategy: WritableSignal<'default' | 'invalid'> = signal('default');
  protected formHasBeenChanged: WritableSignal<boolean> = signal(false);

  // * Computed
  protected readonly tgMask: MaskitoOptions = MaskBuilder.telegramMask();
  protected readonly noSpacesMask: MaskitoOptions = MaskBuilder.noSpacesMask();

  // * Effects
  private contactInfoEffectRef: EffectRef = effect(() => {
    if (this.accountDetailsStore.accountDetails()?.contactInformation) {
      this.patchForm();
      this.contactInfoEffectRef.destroy();
    }
  });

  private editModeEffectRef: EffectRef = effect(() => {
    if (!this.state.isEditMode()) {
      this.resetForm();
    }
  });

  // * Hooks
  ngOnInit(): void {
    this.initForm();

    this.listenFormChanges();
  }

  // * Methods
  private initForm(): void {
    this.form = this.fb.group({
      contactInformation: this.fb.group({
        name: [
          null,
          [
            Validators.required,
            Validators.maxLength(255),
            Validators.minLength(2),
            Validators.pattern(/^(?=.*\S)(?!.*[А-Яа-яЁё]).*$/),
          ],
        ],
        phoneNumber: [null],
        telegram: [null, [CoreValidators.telegram()]],
        physicalBusinessAddress: [
          null,
          [
            Validators.required,
            Validators.minLength(2),
            Validators.maxLength(255),
            Validators.pattern(/^(?=.*\S)(?!.*[А-Яа-яЁё]).*$/),
          ],
        ],
        workEmail: [
          null,
          [Validators.required, Validators.maxLength(254), PatternValidators.email()],
        ],
      }),
    });
  }

  protected patchForm(): void {
    const contactInfo: IContactInformation =
      this.accountDetailsStore.accountDetails()?.contactInformation;
    const phoneNumber: string = contactInfo?.phoneNumber ? `+${contactInfo.phoneNumber}` : null;

    this.form.get('contactInformation').patchValue({ ...contactInfo, phoneNumber });
  }

  private resetForm(): void {
    if (this.form.enabled) {
      this.strategy.set('default');
      this.state.isEditMode.set(false);
      this.form.reset();
      this.form.disable();
      this.patchForm();
    }
  }

  protected setEditMode(): void {
    this.state.isEditMode.set(true);
    this.form.enable();
  }

  protected onDiscardChanges(): void {
    this.shouldDiscardChanges()
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe(result => {
        if (result) {
          this.resetForm();
        }
      });
  }

  protected onSaveChanges(): void {
    if (this.form.invalid) {
      this.strategy.set('invalid');
      this.form.markAllAsTouched();
      updateValueAndValidity(this.form);

      return;
    }

    const phoneNumber: string = this.form
      .get('contactInformation.phoneNumber')
      ?.value.replace(/\D/g, '');

    const raw = this.form.get('contactInformation').getRawValue();

    this.generalService.updateContactInfo({
      ...raw,
      name: raw.name.trim(),
      physicalBusinessAddress: raw.physicalBusinessAddress.trim(),
      phoneNumber,
    });
  }

  public shouldDiscardChanges(): Observable<boolean> {
    if (!this.formHasBeenChanged()) {
      return of(true);
    }

    return this.portalModalService.openDiscardChanges(this.injector);
  }

  private listenFormChanges(): void {
    this.form.valueChanges.pipe(takeUntilDestroyed(this.destroyRef)).subscribe(() => {
      const phoneNumber: string = this.form.get('contactInformation.phoneNumber')?.value || '';
      const formattedPhoneNumber: string = phoneNumber.replace(/\D/g, '');

      const formValue: IContactInformation = {
        ...this.form.get('contactInformation').getRawValue(),
        phoneNumber: formattedPhoneNumber,
      };

      const contactInfo: IContactInformation =
        this.accountDetailsStore.accountDetails()?.contactInformation;

      this.formHasBeenChanged.set(!unstrictDeepEqual(formValue, contactInfo));
    });
  }
}
