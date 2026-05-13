import { computed, inject, Injectable, Signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { FormControl } from '@angular/forms';
import { BaseFiltersService } from '@core/services/base-filters.service';
import { ISelectOption } from '@front/form/form-select';
import { getDataFromDB } from '@ngmd/utils/db';
import { excludeEmptyProps } from '@ngmd/utils/handlers';
import { useApiHub } from '@ngmd/utils/http';
import { PayoutsApiHub } from '@pages/payouts/api';
import { pairwise, startWith } from 'rxjs';

import { PayoutsFiltersDB } from '../components/payouts-filters/db';
import { EnFindByFieldNameFilter } from '../components/payouts-filters/enums';
import { TPayoutsFilters, TPayoutStatusOption } from '../types';
import { createFieldValidator } from '../validators/field-validators';
import { PayoutsQueryStateService } from './payouts-query-state.service';

@Injectable()
export class PayoutsFiltersService extends BaseFiltersService<TPayoutsFilters> {
  protected override queryStateService: PayoutsQueryStateService = inject(PayoutsQueryStateService);
  public apiHub$: PayoutsApiHub = useApiHub(PayoutsApiHub);

  public fieldNameItems: ISelectOption[] = getDataFromDB(PayoutsFiltersDB, [
    'fieldNameItems',
  ]);
  public sortByItems: ISelectOption[] = getDataFromDB(PayoutsFiltersDB, [
    'sortByItems',
  ]);
  public selectDateItems: ISelectOption[] = getDataFromDB(PayoutsFiltersDB, [
    'selectDateItems',
  ]);
  public statusItems: TPayoutStatusOption[] = getDataFromDB(PayoutsFiltersDB, [
    'statusItems',
  ]);

  protected applyLoading: Signal<boolean> = computed(() => this.apiHub$.payouts$.loading());

  public override init(): void {
    super.init();
    this.trackFindByFieldNameControl();
    this.applyInitialValidation();
  }

  protected override initForm(): void {
    this.form = this.fb.group({
      sortBy: [this.sortByItems[0]],
      findBy: this.fb.group({
        fieldName: [this.fieldNameItems[0]],
        fieldValue: [null],
      }),
      date: this.fb.group({
        dateName: [this.selectDateItems[0]],
        dateRange: [null],
      }),
      status: [[]],
    });
  }

  protected override patchFormQuery(): void {
    const formData: Partial<TPayoutsFilters> = this.queryStateService.mapQueryParamsToFormData();

    this.form.patchValue({
      ...formData,
      findBy: {
        fieldName: formData.findBy.fieldName,
        fieldValue: formData.findBy?.fieldValue || null,
      },
    });
  }

  public trackFindByFieldNameControl(): void {
    const initialFieldName: EnFindByFieldNameFilter = this.form.get('findBy.fieldName').value.value;

    this.updateFieldValidator(initialFieldName);

    this.form
      .get('findBy.fieldName')
      ?.valueChanges.pipe(
        startWith(initialFieldName),
        pairwise(),
        takeUntilDestroyed(this.destroyRef),
      )
      .subscribe(([prev, val]) => {
        if (prev.value !== val.value) {
          this.form.get('findBy.fieldValue').setValue(null);
        }

        this.updateFieldValidator(val.value);
      });
  }

  public updateFieldValidator(selectedFieldValue: EnFindByFieldNameFilter): void {
    const valueControl: FormControl = this.form.get('findBy.fieldValue') as FormControl;

    if (!valueControl) {
      return;
    }

    if (!selectedFieldValue) {
      valueControl.clearValidators();
      valueControl.updateValueAndValidity();

      return;
    }

    valueControl.setValidators(createFieldValidator(selectedFieldValue));
    valueControl.updateValueAndValidity();
  }

  public applyInitialValidation(): void {
    const selectedField: FormControl = this.form.get('findBy.fieldName') as FormControl;

    this.updateFieldValidator(selectedField?.value);
  }

  protected override mutationFormData(): Partial<TPayoutsFilters> {
    const rawData = this.form.getRawValue();
    const paramsData: Partial<TPayoutsFilters> = {
      ...rawData,
      sortBy: rawData.sortBy,
      findBy: rawData.findBy?.fieldName ? rawData.findBy : null,
      date: rawData.date?.dateName ? rawData.date : null,
    };

    return excludeEmptyProps(paramsData);
  }
}
