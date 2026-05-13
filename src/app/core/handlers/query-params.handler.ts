import { ActivatedRoute, Router } from '@angular/router';
import { ISelectOption } from '@front/form/form-select';
import { ISimple } from '@ngmd/utils/interfaces';

export function setQueryParams(router: Router, queryObject: ISimple): Promise<boolean> {
  return router.navigate([], {
    queryParams: { ...queryObject },
    queryParamsHandling: 'replace',
  });
}

export function findSelectOptionFromQueryParams<T extends object>(
  queryParams: Partial<T>,
  selectOptions: ISelectOption[],
  fieldName: string,
): ISelectOption {
  const findOption: ISelectOption = selectOptions.find(
    (item: ISelectOption) => item.value === queryParams[fieldName],
  );

  return findOption ?? selectOptions[0];
}

export function hasQueryParams(route: ActivatedRoute): boolean {
  return Object.keys(route.snapshot.queryParams).length > 0;
}
