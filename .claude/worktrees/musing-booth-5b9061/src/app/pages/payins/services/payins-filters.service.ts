import { computed, inject, Injectable, Signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { FormControl } from '@angular/forms';
import { BaseFiltersService } from '@core/services/base-filters.service';
import { BaseQueryStateService } from '@core/services/base-query-state.service';
import { ISelectOption } from '@front/form/form-select';
import { getDataFromDB } from '@ngmd/utils/db';
import { excludeEmptyProps } from '@ngmd/utils/handlers';
import { ApiHub, useApiHub } from '@ngmd/utils/http';
import { PayinsApiHub } from '@pages/payins/api';
import { pairwise, startWith } from 'rxjs';

import { PayinsDB } from '../db';
import { EnFindByFieldNameFilter } from '../enums';
import { TFormData, TPayinsFiltersOptions } from '../types';
import { createFieldValidator } from '../validators/field-validators';
import { PayinsQueryStateService } from './payins-query-state.service';

@Injectable()
export class PayinsFiltersService extends BaseFiltersService<TFormData> {
  public apiHub$: ApiHub<PayinsApiHub> = useApiHub(PayinsApiHub);
  protected override queryStateService: BaseQueryStateService<TFormData> =
    inject(PayinsQueryStateService);

  public filters: Partial<TPayinsFiltersOptions> = getDataFromDB(PayinsDB, [
    'filters',
  ]);

  protected applyLoading: Signal<boolean> = computed(() => this.apiHub$.payins$.loading());

  public trackFindByFieldNameControl(): void {
    this.form
      .get('findBy.fieldName')
      ?.valueChanges.pipe(
        startWith(this.form.get('findBy.fieldName').value),
        pairwise(),
        takeUntilDestroyed(this.destroyRef),
      )
      .subscribe(([prev, val]) => {
        if (prev !== val) {
          this.form.get('findBy.fieldValue').setValue(null);
        }

        this.updateFieldValidator(val);
      });
  }

  public updateFieldValidator(
    selectedFieldValue: ISelectOption<EnFindByFieldNameFilter> | string,
  ): void {
    const valueControl: FormControl = this.form.get('findBy.fieldValue') as FormControl;

    if (!valueControl) {
      return;
    }

    if (!selectedFieldValue) {
      valueControl.clearValidators();
      valueControl.updateValueAndValidity();

      return;
    }

    const fieldName: EnFindByFieldNameFilter =
      (selectedFieldValue as ISelectOption<EnFindByFieldNameFilter>)?.value ??
      (selectedFieldValue as EnFindByFieldNameFilter);

    valueControl.setValidators(createFieldValidator(fieldName));
    valueControl.updateValueAndValidity();
  }

  public applyInitialValidation(): void {
    const selectedField: FormControl = this.form.get('findBy.fieldName') as FormControl;

    this.updateFieldValidator(selectedField?.value);
  }

  public override init(): void {
    super.init();
    this.trackFindByFieldNameControl();
    this.applyInitialValidation();
  }

  protected override initForm(): void {
    this.form = this.fb.group({
      sortBy: [this.filters.sortBy[0]],
      findBy: this.fb.group({
        fieldName: [this.filters.findBy[1]],
        fieldValue: [null],
      }),
      date: this.fb.group({
        dateName: [this.filters.date[0]],
        dateRange: [null],
      }),
      status: [null],
      type: [null],
      bankId: [null],
      isSettledTransactions: [null],
      showAttempted: [false],
    });
  }

  protected override mutationFormData(): Partial<TFormData> {
    const rawData = this.form.getRawValue();

    const paramsData: Partial<TFormData> = {
      ...rawData,
      sortBy: rawData.sortBy,
      findBy: rawData.findBy?.fieldName
        ? {
            fieldName: rawData.findBy.fieldName,
            fieldValue: rawData.findBy.fieldValue,
          }
        : null,
      date: rawData.date?.dateName
        ? {
            dateName: rawData.date.dateName,
            dateRange: rawData.date.dateRange,
          }
        : null,
    };

    return excludeEmptyProps(paramsData);
  }

  protected override patchFormQuery(): void {
    const formData: Partial<TFormData> = this.queryStateService.mapQueryParamsToFormData();

    this.form.patchValue(
      {
        sortBy: formData.sortBy ?? this.filters.sortBy[0],
        findBy: {
          fieldName: formData.findBy?.fieldName || this.filters.findBy[1],
          fieldValue: formData.findBy?.fieldValue ?? null,
        },
        date: formData.date ?? {
          dateName: this.filters.date[0],
          dateRange: null,
        },
        status: formData.status ?? null,
        type: formData.type ?? null,
        bankId: formData.bankId ?? null,
        isSettledTransactions: formData.isSettledTransactions ?? null,
        showAttempted: formData.showAttempted ?? false,
      },
      { emitEvent: false },
    );
  }
}
