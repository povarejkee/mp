import {
  AfterViewInit,
  DestroyRef,
  Directive,
  ElementRef,
  inject,
  input,
  InputSignal,
  output,
  OutputEmitterRef,
} from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { fromEvent } from 'rxjs';

@Directive({
  selector: '[ngScrollThreshold]',
  standalone: true,
})
export class ScrollThresholdDirective implements AfterViewInit {
  public threshold: InputSignal<number> = input(200, { alias: 'ngScrollThreshold' });
  public minScrollDistance: InputSignal<number> = input(80, { alias: 'ngMinScrollDistance' });

  public thresholdReached: OutputEmitterRef<boolean> = output();

  private hostEl: ElementRef = inject(ElementRef);
  private destroyRef: DestroyRef = inject(DestroyRef);

  private isThresholdReached: boolean = false;

  ngAfterViewInit(): void {
    this.thresholdReached.emit(false);
    this.updateThresholdState();

    fromEvent(this.hostEl.nativeElement, 'scroll')
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe(() => this.updateThresholdState());
  }

  private updateThresholdState(): void {
    const element: HTMLElement = this.hostEl.nativeElement;
    const maxScrollableDistance = element.scrollHeight - element.clientHeight;

    if (maxScrollableDistance < this.minScrollDistance() && !this.isThresholdReached) {
      return;
    }

    const isThresholdReached: boolean = element.scrollTop > this.threshold();

    if (isThresholdReached !== this.isThresholdReached) {
      this.isThresholdReached = isThresholdReached;

      this.thresholdReached.emit(this.isThresholdReached);
    }
  }
}
