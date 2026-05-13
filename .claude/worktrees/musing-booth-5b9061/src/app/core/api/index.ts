import { ICurrentUser } from '@core/interfaces/current-user.interface';
import { GetRequest, useGet } from '@ngmd/utils/http';

export class RootApiHub {
  public currentUser$: GetRequest<ICurrentUser> = useGet('@/currentUser');
}
