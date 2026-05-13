import { inject, Injectable, Injector } from '@angular/core';
import { Params } from '@angular/router';
import { BaseQueryStateService } from '@core/services/base-query-state.service';
import { TFilterBuilder } from '@core/types/filters-builder.types';
import { ISelectOption } from '@front/form/form-select';
import { TFilter } from '@front/table';
import { getDataFromDB } from '@ngmd/utils/db';
import { State, useState } from '@ngmd/utils/state';
import { PayoutsService } from '@pages/payouts/services/payouts.service';

import { PayoutsFiltersDB } from '../components/payouts-filters/db';
import { PayoutsDB } from '../db';
import {
  mapFormDataToFiltersArray,
  mapFormDataToQueryParams,
  mapQueryParamsToFormData,
} from '../handlers';
import { PayoutsState } from '../state';
import { TPayoutsFilters, TPayoutsQueryParams } from '../types';

@Injectable()
export class PayoutsQueryStateService extends BaseQueryStateService<Partial<TPayoutsFilters>> {
  protected state: State<PayoutsState> = useState(PayoutsState);
  protected injector: Injector = inject(Injector);

  public filtersBuilder: TFilterBuilder<TPayoutsFilters, TFilter[]> = getDataFromDB(PayoutsDB, [
    'filtersBuilder',
  ]) as any;
  private fieldNameItems: ISelectOption[] = getDataFromDB(PayoutsFiltersDB, ['fieldNameItems']);
  private selectDateItems: ISelectOption[] = getDataFromDB(PayoutsFiltersDB, ['selectDateItems']);
  private sortByItems: ISelectOption[] = getDataFromDB(PayoutsFiltersDB, ['sortByItems']);

  public init(): void {
    const formData: Partial<TPayoutsFilters> = this.mapQueryParamsToFormData();
    this.updateParamsState(formData);
  }

  protected getApiData(): void {
    const queryParams: Params = this.route.snapshot.queryParams;

    this.injector.get(PayoutsService).getPayouts(queryParams);
  }

  protected mapFormDataToFiltersArray(paramsState: Partial<TPayoutsFilters>): TFilter[] {
    const paramsStateClone: Partial<TPayoutsFilters> = structuredClone(paramsState);

    return mapFormDataToFiltersArray(paramsStateClone, this.filtersBuilder as any);
  }

  public mapFormDataToQueryParams(
    paramsState: Partial<TPayoutsFilters>,
  ): Partial<TPayoutsQueryParams> {
    return mapFormDataToQueryParams(paramsState);
  }

  public mapQueryParamsToFormData(): Partial<TPayoutsFilters> {
    const queryParams: Params = this.route.snapshot.queryParams;

    return mapQueryParamsToFormData(
      queryParams,
      this.sortByItems,
      this.selectDateItems,
      this.fieldNameItems,
    );
  }
}
