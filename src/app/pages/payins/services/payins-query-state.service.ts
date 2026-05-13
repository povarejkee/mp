import { inject, Injectable, Injector } from '@angular/core';
import { Params } from '@angular/router';
import { BaseQueryStateService } from '@core/services/base-query-state.service';
import { TFilterBuilder } from '@core/types/filters-builder.types';
import { ISelectOption } from '@front/form/form-select';
import { TFilter } from '@front/table';
import { getDataFromDB } from '@ngmd/utils/db';
import { ISimple } from '@ngmd/utils/interfaces';
import { State, useState } from '@ngmd/utils/state';
import { Store, useStore } from '@ngmd/utils/store';
import { PayinsDB } from '@pages/payins/db';
import {
  mapFormDataToFiltersArray,
  mapFormDataToQueryParams,
  mapQueryParamsToFormData,
} from '@pages/payins/handlers';
import { PayinsService } from '@pages/payins/services/payins.service';
import { PayinsState } from '@pages/payins/state/payins.state';
import { TFormData } from '@pages/payins/types';

import { PayinsStore } from '../store';

@Injectable()
export class PayinsQueryStateService extends BaseQueryStateService<TFormData> {
  // * inject
  protected injector: Injector = inject(Injector);
  protected state: State<PayinsState> = useState(PayinsState);
  private store: Store<PayinsStore> = useStore(PayinsStore);

  // * db
  public fieldNameItems: ISelectOption<string>[] = getDataFromDB(PayinsDB, [
    'filters',
    'findBy',
  ]);
  public selectDateItems: ISelectOption<string>[] = getDataFromDB(PayinsDB, [
    'filters',
    'date',
  ]);
  public sortByItems: ISelectOption<string>[] = getDataFromDB(PayinsDB, [
    'filters',
    'sortBy',
  ]);

  public filtersBuilder: TFilterBuilder<TFormData, TFilter>[] = getDataFromDB(PayinsDB, [
    'filtersBuilder',
  ]);

  // * methods
  /**
   * метод при инициализации страницы payins
   */
  public init(): void {
    const formData: Partial<TFormData> = this.mapQueryParamsToFormData();
    this.updateParamsState(formData);
  }

  /**
   * получение данных по апи
   */
  protected getApiData(): void {
    const queryParams: Params = this.route.snapshot.queryParams;

    this.injector.get(PayinsService).getPayins(queryParams);
  }

  /**
   * возвращает преобразованные данные из paramsState в массив для отображения фильтров
   */
  protected mapFormDataToFiltersArray(paramsState: TFormData): TFilter[] {
    const paramsStateClone: TFormData = structuredClone(paramsState);
    const bankName: string = this.store
      .banks()
      ?.find(bank => bank.bankId === paramsState.bankId)?.name;

    if (bankName) {
      paramsStateClone.bankId = bankName;
    } else {
      paramsStateClone.bankId = null;
    }

    return mapFormDataToFiltersArray(paramsStateClone, this.filtersBuilder);
  }

  /**
   * возвращает преобразованные данные из paramsState в объект для установки квери-параметров
   */
  protected mapFormDataToQueryParams(paramsState: TFormData): ISimple {
    return mapFormDataToQueryParams(paramsState);
  }

  /**
   * возвращает преобразованные данные из квери-параметра в объект для paramsState
   */
  public mapQueryParamsToFormData(): Partial<TFormData> {
    const queryParams: Params = this.route.snapshot.queryParams;

    return mapQueryParamsToFormData(
      queryParams,
      this.fieldNameItems,
      this.selectDateItems,
      this.sortByItems,
    );
  }
}
