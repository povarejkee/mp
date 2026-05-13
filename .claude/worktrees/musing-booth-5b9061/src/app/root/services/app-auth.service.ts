import { DestroyRef, inject, Injectable } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { AuthService } from '@auth0/auth0-angular';
import { TWindowDocument, WINDOW } from '@ngmd/utils/injection';
import { filter } from 'rxjs';

@Injectable()
export class AppAuthService {
  private auth0Service: AuthService = inject(AuthService);
  private destroyRef: DestroyRef = inject(DestroyRef);
  private window: TWindowDocument = inject(WINDOW);

  // list of errors that requires auto logout
  private email: string = null;
  private errorsToLogout: string[] = [
    'missing_refresh_token',
    'login_required',
    'invalid_grant',
  ];

  public logout(): void {
    this.auth0Service.logout({ logoutParams: { returnTo: this.window.location.origin } });
  }

  public init(): void {
    this.getUserEmail();
    this.listenErrors();
  }

  public get userEmail(): string {
    return this.email;
  }

  private listenErrors(): void {
    this.auth0Service.error$
      .pipe(
        takeUntilDestroyed(this.destroyRef),
        filter((e: any) => this.errorsToLogout.includes(e.error)),
      )
      .subscribe(() => {
        this.auth0Service.logout({ logoutParams: { returnTo: this.window.location.origin } });
      });
  }

  private getUserEmail(): void {
    this.auth0Service.user$.pipe(takeUntilDestroyed(this.destroyRef)).subscribe(user => {
      this.email = user?.email || null;
    });
  }
}
