import { ChangeDetectionStrategy, Component, inject, signal, WritableSignal } from '@angular/core';
import { MODAL_DATA, TModalData } from '@front/kit/modal';

import { ErrorMessageImports } from './imports';

@Component({
  selector: 'ng-error-message',
  imports: ErrorMessageImports,
  templateUrl: './error-message.component.html',
  styleUrl: './error-message.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ErrorMessageComponent {
  protected data: TModalData = inject(MODAL_DATA, { optional: true });

  protected copyTooltip: WritableSignal<string> = signal('Copy');

  public onCopyClick(): void {
    this.copyTooltip.set('Copied');
  }

  protected onPointerLeave(): void {
    if (this.copyTooltip() === 'Copy') return;

    setTimeout(() => {
      this.copyTooltip.set('Copy');
    }, 250);
  }
}
