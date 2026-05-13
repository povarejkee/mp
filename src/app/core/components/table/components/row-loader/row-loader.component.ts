import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  effect,
  EffectRef,
  inject,
  input,
  InputSignal,
  signal,
  untracked,
  WritableSignal,
} from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { LoaderComponent } from '@front/kit/loader';
import { Subscription, timer } from 'rxjs';

@Component({
  selector: 'ng-row-loader',
  imports: [LoaderComponent],
  templateUrl: './row-loader.component.html',
  styleUrl: './row-loader.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    '[style.--animation-ms]': '`${animationMS}ms`',
  },
})
export class RowLoaderComponent {
  public loading: InputSignal<boolean> = input(false);
  public delay: InputSignal<number> = input(0);

  protected showLoading: WritableSignal<boolean> = signal(false);
  protected animateLeave: WritableSignal<boolean> = signal(false);
  protected animateEnter: WritableSignal<boolean> = signal(false);

  private destroyRef: DestroyRef = inject(DestroyRef);
  private delayRef: Subscription;
  private animationDelayRef: Subscription;
  protected animationMS: number = 200; // milliseconds

  private loadingEffectRef: EffectRef = effect(() => {
    const delay: number = untracked(() => this.delay());
    const loading: boolean = this.loading();
    this.delayRef?.unsubscribe();

    if (!delay) {
      this.setShowLoading(loading);

      return;
    }

    this.delayRef = timer(delay)
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe(() => this.setShowLoading(loading));
  });

  private setShowLoading(loading: boolean): void {
    this.animationDelayRef?.unsubscribe();

    if (loading) {
      this.showLoading.set(true);
      this.animateLeave.set(false);

      requestAnimationFrame(() => this.animateEnter.set(true));

      return;
    }

    this.animateLeave.set(true);
    this.animateEnter.set(false);

    this.animationDelayRef = timer(this.animationMS)
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe(() => {
        this.animateLeave.set(false);
        this.showLoading.set(false);
      });
  }
}
