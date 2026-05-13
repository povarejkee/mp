import { InitializeMeta } from '@ngmd/utils/initializer';

export interface IEnvironment extends InitializeMeta {
  production: boolean;
  ASSETS_PATH: string;
  DOMAIN?: string;
  ENV?: string;
  TEST_DOMAIN?: string;
}
