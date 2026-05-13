import { NotificationDto } from '@ngmd/websocket';

export enum EnWebsocketEvents {
  REPORT_GENERATION_SUCCEEDED = 'report_generation_succeeded',
  REPORT_GENERATION_FAILED = 'report_generation_failed',
  FORCE_LOGOUT = 'force_logout',
}

export type TAppWebsocketOutputActions =
  | NotificationDto<EnWebsocketEvents.FORCE_LOGOUT>
  | NotificationDto<EnWebsocketEvents.REPORT_GENERATION_FAILED, { id: string }>
  | NotificationDto<EnWebsocketEvents.REPORT_GENERATION_SUCCEEDED, { id: string }>;
