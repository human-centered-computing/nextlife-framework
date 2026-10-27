import { InjectionToken } from '@angular/core';
import { environment } from '@env/environment';

export interface NextLifeAppConfig {
  appName: string;
  production: boolean;
  apiBaseUrl: string;
  auth: {
    url: string;
    realm: string;
    clientId: string;
  };
  features: {
    localUser: boolean;
    globalSearch: boolean;
    nextRoleMock: boolean;
  };
}

export const APP_CONFIG = new InjectionToken<NextLifeAppConfig>('NEXTLIFE_APP_CONFIG', {
  providedIn: 'root',
  factory: () => environment
});
