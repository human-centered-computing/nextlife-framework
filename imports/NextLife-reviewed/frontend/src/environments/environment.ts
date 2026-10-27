export const environment = {
  production: true,
  appName: 'NextLife',
  apiBaseUrl: '/api',
  auth: {
    url: 'https://login.harran.edu.tr',
    realm: 'harranuniversity',
    clientId: 'nextlife-web'
  },
  features: {
    localUser: false,
    globalSearch: true,
    nextRoleMock: false
  }
} as const;
