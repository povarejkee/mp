import {
  DestroyRef,
  Directive,
  effect,
  EffectRef,
  inject,
  input,
  InputSignal,
  TemplateRef,
  ViewContainerRef,
} from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { Subscription, timer } from 'rxjs';

@Directive({
  selector: '[ngDelayedIf]',
})
export class DelayedIfDirective {
  private templateRef: TemplateRef<unknown> = inject(TemplateRef);
  private viewContainer: ViewContainerRef = inject(ViewContainerRef);
  private destroyRef: DestroyRef = inject(DestroyRef);

  public active: InputSignal<boolean> = input.required({ alias: 'ngDelayedIf' });
  public delay: InputSignal<number> = input(500, { alias: 'ngDelayedIfDelay' });

  public timerRef: Subscription;

  private effectRef: EffectRef = effect(() => {
    this.timerRef?.unsubscribe();
    this.viewContainer.clear();

    if (!this.active()) return;

    this.timerRef = timer(this.delay())
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe(() => {
        if (!this.active()) return;

        this.viewContainer.clear();
        this.viewContainer.createEmbeddedView(this.templateRef);
      });
  });
}
