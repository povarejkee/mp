import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'ng-test-environment-banner',
  imports: [],
  templateUrl: './test-environment-banner.component.html',
  styleUrl: './test-environment-banner.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TestEnvironmentBannerComponent {
  protected readonly arrayPhrases: string[] = Array.from(new Array(30));
}
