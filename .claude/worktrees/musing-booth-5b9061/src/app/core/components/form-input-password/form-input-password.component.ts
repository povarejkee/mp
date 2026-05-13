import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  inject,
  OnDestroy,
  Renderer2,
  signal,
  WritableSignal,
} from '@angular/core';
import { FormInputComponent } from '@front/form/form-input';

import { FormInputPasswordImports } from './imports';

@Component({
  selector: 'ui-form-input-password',
  imports: FormInputPasswordImports,
  templateUrl: './form-input-password.component.html',
  styleUrl: './form-input-password.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class FormInputPasswordComponent extends FormInputComponent implements OnDestroy {
  // * Injections
  private elRef: ElementRef = inject(ElementRef);
  private renderer: Renderer2 = inject(Renderer2);

  // * Props
  protected hidden: WritableSignal<boolean> = signal(true);
  private unlisteners: Array<() => void> = [];

  // * Hooks
  override ngOnInit(): void {
    super.ngOnInit();
    const nativeInput: HTMLInputElement = this.elRef.nativeElement.querySelector('input');

    this.unlisteners.push(this.renderer.listen(nativeInput, 'blur', () => this.onBlur()));
    this.unlisteners.push(this.renderer.listen(nativeInput, 'focus', () => this.onFocus()));
  }

  ngOnDestroy(): void {
    this.unlisteners.forEach(unlisten => unlisten());
  }

  // * Methods
  protected toggle(): void {
    this.hidden.update(val => !val);
  }

  protected onModelChange(value: string): void {
    if (value !== this.value()) {
      this.value.set(value);
    }

    this.onChange(value);
  }
}
