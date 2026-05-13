import { inject, Injectable } from '@angular/core';
import { AuthService } from '@auth0/auth0-angular';
import { RootApiHub } from '@core/api';
import { ICurrentUser } from '@core/interfaces/current-user.interface';
import { ApiHub, useRootApiHub } from '@ngmd/utils/http';
import { Store, useRootStore } from '@ngmd/utils/store';
import { RootStore } from '@store/root.store';
import { filter, Observable, of, switchMap, take, tap } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class CurrentUserService {
  private auth0Service: AuthService = inject(AuthService);
  private apiHub: ApiHub<RootApiHub> = useRootApiHub();
  private rootStore: Store<RootStore> = useRootStore();

  public loadCurrentUser(): Observable<ICurrentUser> {
    const existingUser: ICurrentUser = this.rootStore.currentUser();

    if (existingUser) {
      return of(existingUser);
    }

    return this.auth0Service.isAuthenticated$.pipe(
      filter(Boolean),
      take(1),
      switchMap(() =>
        this.apiHub.currentUser$.request().pipe(
          take(1),
          tap((currentUser: ICurrentUser) => this.rootStore.currentUser.set(currentUser)),
        ),
      ),
    );
  }
}
