import { computed, inject, Injectable, Signal, WritableSignal } from '@angular/core';
import { ActivatedRoute, Params, Router } from '@angular/router';
import { setQueryParams } from '@core/handlers/query-params.handler';
import { signalWatch } from '@core/utils/signal-watch';
import { TFilter } from '@front/table';
import { excludeEmptyProps, isEmptyObject, removeItem } from '@ngmd/utils/handlers';
import { ISimple } from '@ngmd/utils/interfaces';

@Injectable()
export abstract class BaseQueryStateService<FormData> {
  protected route: ActivatedRoute = inject(ActivatedRoute);
  private router: Router = inject(Router);

  /**
   * сигнал изменение которого меняет список фильтров, квери-параметры и отправляет запрос
   */
  protected paramsState: WritableSignal<Partial<FormData>> = signalWatch(
    null,
    this.handleParamsState.bind(this),
  );

  /**
   * computed который возвращает массив для отображения фильтров над таблицей
   */
  public queryParamsView: Signal<TFilter[]> = computed(() => {
    const queryParams: Params = this.route.snapshot.queryParams;
    const paramsState: Partial<FormData> = this.paramsState();

    return !isEmptyObject(queryParams) ? this.mapFormDataToFiltersArray(paramsState) : [];
  });

  protected abstract mapFormDataToFiltersArray(formData: Partial<FormData>): TFilter[];
  protected abstract mapFormDataToQueryParams(formData: Partial<FormData>): ISimple;
  public abstract mapQueryParamsToFormData(): Partial<FormData>;
  protected abstract getApiData(): void;

  /**
   * Метод отрабатывает когда меняется сигнал paramsState (удаление/добавление фильтра(ов))
   */
  protected async handleParamsState(formData: Partial<FormData>): Promise<void> {
    await setQueryParams(this.router, this.mapFormDataToQueryParams(formData));
    this.getApiData(); // вызов апишки
  }

  /**
   * метод для изменения сигнала paramsState во внешнем окружении
   */
  public updateParamsState(value: Partial<FormData>): void {
    this.paramsState.set(value);
  }

  /**
   * метод для получения сигнала paramsState во внешнем окружении
   */
  public getParamsState(): Partial<FormData> {
    return this.paramsState();
  }

  /**
   * метод для удаления одного фильтра
   */
  public removeQuery(filterItem: TFilter): void {
    this.paramsState.update(paramsState => {
      const currentValue = paramsState[filterItem.value as keyof FormData];
      const isArray: boolean = Array.isArray(currentValue);
      const isRemoveArrayItem: boolean = isArray && (currentValue as unknown[]).length > 1;

      return excludeEmptyProps({
        ...paramsState,
        [filterItem.value]: isRemoveArrayItem
          ? removeItem(currentValue as unknown[], filterItem.id)
          : null,
      }) as Partial<FormData>;
    });
  }

  /**
   * метод для удаления всех фильтров из списка фильтров над таблицей
   */
  public removeAllQuery(): void {
    this.paramsState.set({});
  }
}
