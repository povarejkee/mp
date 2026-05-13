import { NgTemplateOutlet } from '@angular/common';
import { Provider, Type } from '@angular/core';
import { PortalModalService } from '@core/services/portal-modal.service';
import { ButtonComponent } from '@front/kit/button';
import { SkeletonDirective } from '@front/kit/common';
import { NotificationComponent } from '@front/kit/notification';
import { provideApiHub } from '@ngmd/utils/http';
import { provideState } from '@ngmd/utils/state';
import { provideStore } from '@ngmd/utils/store';

import { FasterPaymentsApiHub } from '../api';
import { FasterPaymentsInfoComponent } from '../components/faster-payments-info/faster-payments-info.component';
import { FasterPaymentsService } from '../services/faster-payments.service';
import { FasterPaymentsState } from '../state';
import { FasterPaymentsStore } from '../store';

export const FasterPaymentsImports: Type<unknown>[] = [
  ButtonComponent,
  NgTemplateOutlet,
  FasterPaymentsInfoComponent,
  NotificationComponent,
  SkeletonDirective,
] as const;

export const FasterPaymentsProviders: Provider[] = [
  provideStore(FasterPaymentsStore),
  provideState(FasterPaymentsState),
  provideApiHub(FasterPaymentsApiHub),
  FasterPaymentsService,
  PortalModalService,
] as const;
