import { DestroyRef, inject, Injectable } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { Router } from '@angular/router';
import { AuthService } from '@auth0/auth0-angular';
import { PortalAlertService } from '@core/services/portal-alert.service';
import { EnWebsocketEvents, TAppWebsocketOutputActions } from '@core/types/websocket.types';
import { IConfig } from '@env/config';
import { HttpTransportType } from '@microsoft/signalr';
import { InitializeState } from '@ngmd/utils/initializer';
import { useWebsocket } from '@ngmd/websocket';
import { WsSignalr } from '@ngmd/websocket/signalr';
import { delay, filter, firstValueFrom, take } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class WebsocketService {
  private ws: WsSignalr<null, TAppWebsocketOutputActions> = useWebsocket();
  private initializeState: InitializeState<IConfig> = inject(InitializeState);
  private destroyRef: DestroyRef = inject(DestroyRef);
  private authService: AuthService = inject(AuthService);
  private alertService: PortalAlertService = inject(PortalAlertService);
  private router: Router = inject(Router);

  public init(): void {
    this.authService.isAuthenticated$
      .pipe(filter(Boolean), take(1), takeUntilDestroyed(this.destroyRef))
      .subscribe(() => {
        this.connect();
      });
  }

  private async connect(): Promise<void> {
    if (this.ws.isConnected) {
      return;
    }

    const token: string = await firstValueFrom(this.authService.getAccessTokenSilently());

    await this.ws.connect(`${this.initializeState.config().WS_HOST}/hubs/notifications`, {
      withCredentials: false,
      skipNegotiation: true,
      transport: HttpTransportType.WebSockets,
      accessTokenFactory: () => token,
    });

    this.listenSocket();
  }

  private listenSocket(): void {
    this.ws
      .on(
        EnWebsocketEvents.FORCE_LOGOUT,
        EnWebsocketEvents.REPORT_GENERATION_FAILED,
        EnWebsocketEvents.REPORT_GENERATION_SUCCEEDED,
      )
      .pipe(delay(1000), takeUntilDestroyed(this.destroyRef))
      .subscribe((event: TAppWebsocketOutputActions) => {
        this.alertService.closeAlert();
        switch (event.type) {
          case EnWebsocketEvents.REPORT_GENERATION_SUCCEEDED: {
            this.alertService.showSuccess({ text: 'Your report is ready' });
            break;
          }
          case EnWebsocketEvents.REPORT_GENERATION_FAILED: {
            this.alertService.showError();
            break;
          }
          case EnWebsocketEvents.FORCE_LOGOUT: {
            this.router.navigate(['/logout'], { skipLocationChange: true });
            break;
          }
        }
      });
  }
}
