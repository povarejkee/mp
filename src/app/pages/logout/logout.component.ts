import { ChangeDetectionStrategy, Component, inject, OnInit } from '@angular/core';
import { AppAuthService } from '@root/services/app-auth.service';

@Component({
  selector: 'ng-logout',
  template: '',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class LogoutComponent implements OnInit {
  private authService: AppAuthService = inject(AppAuthService);

  ngOnInit(): void {
    this.authService.logout();
  }
}
