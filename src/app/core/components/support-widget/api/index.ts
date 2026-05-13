import { ISupportRequest } from '@core/components/support-widget/interfaces';
import { PostRequest, usePost } from '@ngmd/utils/http';

export class SupportApiHub {
  public supportRequest$: PostRequest<ISupportRequest> = usePost('@/support');
}
