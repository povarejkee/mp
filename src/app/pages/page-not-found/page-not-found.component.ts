import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { Router } from '@angular/router';

import { LensEffectDirective } from './directives/lens-effect.directive';

@Component({
  selector: 'ng-page-not-found',
  imports: [LensEffectDirective],
  templateUrl: './page-not-found.component.html',
  styleUrl: './page-not-found.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PageNotFoundComponent {
  private router: Router = inject(Router);

  protected goToHomePage(): void {
    this.router.navigate(['']);
  }
}
