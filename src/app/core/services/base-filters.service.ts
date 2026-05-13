import {
  computed,
  DestroyRef,
  inject,
  Injectable,
  Injector,
  Signal,
  signal,
  Type,
  WritableSignal,
} from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { FormBuilder, FormGroup } from '@angular/forms';
import { unstrictDeepEqual } from '@core/helpers/deep-equal';
import { DrawerService, TDrawerRef } from '@front/kit/drawer';
import { skip } from 'rxjs';

import { BaseQueryStateService } from './base-query-state.service';

@Injectable()
export abstract class BaseFiltersService<FormData> {
  private drawerService: DrawerService = inject(DrawerService);
  private injector: Injector = inject(Injector);
  protected fb: FormBuilder = inject(FormBuilder);
  protected destroyRef: DestroyRef = inject(DestroyRef);

  protected abstract queryStateService: BaseQueryStateService<FormData>;

  private drawerRef!: TDrawerRef;

  private defaultValue: FormData = null;
  private initialValue: FormData = null;

  private formDefault: WritableSignal<boolean> = signal(true);
  private formChanged: WritableSignal<boolean> = signal(false);

  protected applyDisabled: Signal<boolean> = computed(() => !this.formChanged());
  protected resetDisabled: Signal<boolean> = computed(() => this.formDefault());
  protected abstract applyLoading: Signal<boolean>;

  public form: FormGroup;

  public openFilters(component: Type<unknown>): void {
    this.patchFormQuery();
    this.saveInitialValue();
    this.formDefault.set(unstrictDeepEqual(this.form.getRawValue(), this.defaultValue));
    this.formChanged.set(false);

    this.drawerRef = this.drawerService.show(
      {
        component,
        injector: this.injector,
      },
      {
        isBackdropVisible: true,
        closeOnBackdropClick: false,
        title: 'Filters',
        actions: [
          {
            testId: 'reset-filters',
            text: 'Clear filters',
            view: 'default',
            appearance: 'outline',
            disabled: this.resetDisabled,
            method: (): void => {
              this.resetFilters();
            },
          },
          {
            testId: 'apply-filters',
            text: 'Apply',
            disabled: this.applyDisabled,
            loading: this.applyLoading,
            method: (): void => {
              if (this.form.valid) {
                this.setQueryParamsAndGetData();
              }
            },
          },
        ],
        onIconClose: (): void => {
          this.closeDrawer();
        },
      },
    );
  }

  public resetFilters(): void {
    this.form.reset(this.defaultValue);
  }

  public init(): void {
    this.initForm();
    this.saveDefaultValue();
    this.listenFormChange();
  }

  protected abstract initForm(): void;

  protected abstract mutationFormData(): Partial<FormData>;

  protected abstract patchFormQuery(): void;

  public setQueryParamsAndGetData(): void {
    this.queryStateService.updateParamsState(this.mutationFormData());
  }

  private listenFormChange(): void {
    this.form.valueChanges.pipe(skip(1), takeUntilDestroyed(this.destroyRef)).subscribe(() => {
      this.formDefault.set(unstrictDeepEqual(this.form.getRawValue(), this.defaultValue));
      this.formChanged.set(!unstrictDeepEqual(this.form.getRawValue(), this.initialValue));
    });
  }

  private saveDefaultValue(): void {
    this.defaultValue = this.form.getRawValue();
  }

  private saveInitialValue(): void {
    this.initialValue = this.form.getRawValue();
  }

  public closeDrawer(): void {
    this.drawerRef?.close();
    this.drawerRef = null;
  }
}
