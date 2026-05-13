import { ChangeDetectionStrategy, Component, input, InputSignal } from '@angular/core';

import { ValueRendererImports } from './imports';

@Component({
  selector: 'ng-value-renderer',
  imports: ValueRendererImports,
  templateUrl: './value-renderer.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ValueRendererComponent {
  public templateName: InputSignal<string> = input();
  public context: InputSignal<{ $implicit: unknown }> = input();
}
