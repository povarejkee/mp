import {
  Directive,
  effect,
  EffectRef,
  inject,
  input,
  InputSignal,
  TemplateRef,
  ViewContainerRef,
} from '@angular/core';
import { ICurrentUser } from '@core/interfaces/current-user.interface';
import { TUserRole } from '@core/types/user-role.types';
import { Store, useRootStore } from '@ngmd/utils/store';
import { RootStore } from '@store/root.store';

@Directive({
  standalone: true,
  selector: '[ngShowForRoles]',
})
export class ShowForRolesDirective {
  private templateRef: TemplateRef<unknown> = inject(TemplateRef);
  private viewContainer: ViewContainerRef = inject(ViewContainerRef);
  private rootStore: Store<RootStore> = useRootStore();

  public roles: InputSignal<TUserRole[]> = input.required<TUserRole[]>({
    alias: 'ngShowForRoles',
  });

  private checkRolesEffect: EffectRef = effect(() => {
    const allowedRoles: TUserRole[] = this.roles();
    const currentUser: ICurrentUser = this.rootStore.currentUser();

    if (!currentUser) {
      return;
    }

    const shouldShow: boolean = allowedRoles.includes(currentUser.role);

    if (shouldShow && this.viewContainer.length === 0) {
      this.viewContainer.createEmbeddedView(this.templateRef);
    } else if (!shouldShow && this.viewContainer.length > 0) {
      this.viewContainer.clear();
    }
  });
}
