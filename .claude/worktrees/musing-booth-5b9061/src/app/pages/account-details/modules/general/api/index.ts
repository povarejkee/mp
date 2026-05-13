import { PatchRequest, usePatch } from '@ngmd/utils/http';

import { IPatchContactInformationBody } from '../interfaces';

export class GeneralApiHub {
  public patchContactInfo$: PatchRequest<IPatchContactInformationBody> = usePatch(
    '@/account-details/contact',
  );
}
