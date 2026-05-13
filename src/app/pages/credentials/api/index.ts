import { GetRequest, PostRequest, useGet, usePost } from '@ngmd/utils/http';

import { ICredentials } from '../interfaces';

export class CredentialsApiHub {
  public credentials$: GetRequest<ICredentials> = useGet('@/credentials');

  public resetSigningKey$: PostRequest<null, Pick<ICredentials, 'signingKey'>> = usePost(
    '@/credentials/signing-key/regenerate',
  );

  public resetApiKey$: PostRequest<null, Pick<ICredentials, 'apiKey'>> = usePost(
    '@/credentials/api-key/regenerate',
  );
}
