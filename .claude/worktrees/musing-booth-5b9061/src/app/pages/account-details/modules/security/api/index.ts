import { PostRequest, usePost } from '@ngmd/utils/http';

import { TChangePasswordBody } from '../types';

export class SecurityApiHub {
  public changePassword$: PostRequest<TChangePasswordBody> = usePost(
    '@/account-details/security/change-password',
  );
}
