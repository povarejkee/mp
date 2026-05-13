import { inject } from '@angular/core';
import { toObservable } from '@angular/core/rxjs-interop';
import { ActivatedRouteSnapshot, CanActivateFn, Router } from '@angular/router';
import { SUPPORT_ALLOWED_ROUTES } from '@core/constants/routes.constants';
import { EnUserRole } from '@core/enums/user-role.enum';
import { ICurrentUser } from '@core/interfaces/current-user.interface';
import { PortalAlertService } from '@core/services/portal-alert.service';
import { Store, useRootStore } from '@ngmd/utils/store';
import { RootStore } from '@store/root.store';
import { catchError, filter, map, Observable, take } from 'rxjs';

function checkUserRole(
  currentUser: ICurrentUser,
  route: ActivatedRouteSnapshot,
  router: Router,
): boolean {
  if (!currentUser) {
    return false;
  }

  if (currentUser.role === EnUserRole.SUPPORT) {
    const currentPath: string = route.routeConfig?.path || '';
    const isAllowedPath: boolean = SUPPORT_ALLOWED_ROUTES.includes(currentPath);

    if (!isAllowedPath) {
      router.navigate(['/payins']);

      return false;
    }
  }

  return true;
}

export const rolesGuard: CanActivateFn = (
  route: ActivatedRouteSnapshot,
): Observable<boolean> | never => {
  const router: Router = inject(Router);
  const alerts: PortalAlertService = inject(PortalAlertService);
  const rootStore: Store<RootStore> = useRootStore();

  return toObservable(rootStore.currentUser).pipe(
    filter(Boolean),
    take(1),
    map((currentUser: ICurrentUser) => checkUserRole(currentUser, route, router)),
    catchError(error => {
      alerts.showError();

      throw error;
    }),
  );
};
