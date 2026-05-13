import { ChangeDetectionStrategy, Component, inject, OnInit } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { CurrentUserService } from '@core/services/current-user.service';
import { WebsocketService } from '@core/services/websocket.service';

import { AppAuthService } from './services/app-auth.service';

@Component({
  selector: 'ng-root',
  imports: [RouterOutlet],
  template: '<router-outlet />',
  styleUrl: './app.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AppComponent implements OnInit {
  private authService: AppAuthService = inject(AppAuthService);
  private currentUserService: CurrentUserService = inject(CurrentUserService);
  private websocketService: WebsocketService = inject(WebsocketService);

  ngOnInit(): void {
    this.authService.init();
    this.currentUserService.loadCurrentUser().subscribe();
    this.websocketService.init();
  }
}
