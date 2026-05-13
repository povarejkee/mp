import { environment } from '@env';
import { IEnvironmentConfig } from '@root/interfaces';

const ENV_PATTERN: RegExp = /^(test|dev|stage|qa\d+)$/;

export function getEnvironmentFromHostname(): IEnvironmentConfig {
  if (environment.DOMAIN) {
    return {
      env: environment.ENV,
      domain: environment.DOMAIN,
    };
  }

  const hostname: string = window.location.hostname;

  const parts: string[] = hostname.split('.');
  const first: string = parts[0];

  const env: string = ENV_PATTERN.test(first) ? first : '';

  const domain: string = parts.slice(-2).join('.');

  return { env, domain };
}
