# NextLife Angular Template

NextLife platformunun ortak frontend uygulama kabuğudur. Tüm NextLife modülleri aynı layout, tema, auth, yetki, arama, bildirim, mesaj ve yardım yapısını kullanmalıdır.

## Mimari Karar

- Angular 21+
- Standalone components
- Zoneless change detection
- Signals tabanlı layout state
- Lazy route yapısı
- NextID / Keycloak OIDC entegrasyonuna hazır auth katmanı
- Yetkiye göre görünür menü
- Sabit global üst bar
- Açılır/kapanır ve sabitlenebilir sol menü
- Açılır/kapanır ve sabitlenebilir sağ panel
- İçerik tam ekran, tarayıcı tam ekran ve sunum modu hazırlığı
- Docker + Nginx SPA yayını

## Klasör Yapısı

```text
src/app
  core
    auth
    config
    http
    layout
    navigation
    notifications
    search
  layout
    app-shell
    topbar
    sidebar
    right-panel
  features
    dashboard
    placeholder
  pages
    forbidden
    not-found
    server-error
  shared
    ui
      empty-state
      page-header
      status-badge
src/environments
src/styles
src/assets
```

## Ortak Frontend Altyapısı

### Ortam ve Uygulama Ayarları

Build ortamına göre `src/environments` altındaki ayarlar kullanılır. Uygulama içinde doğrudan environment import etmek yerine `APP_CONFIG` enjekte edilmelidir.

```ts
private readonly config = inject(APP_CONFIG);
```

Production ortamında `/api` yolunun gateway veya ilgili backend servisine reverse proxy edilmesi beklenir.

### API İstemcisi

Tüm HTTP çağrıları `ApiClient` üzerinden yapılabilir. Base URL, bearer token, global yüklenme çubuğu ve hata bildirimi merkezi olarak uygulanır.

```ts
private readonly api = inject(ApiClient);

loadRoles() {
  return this.api.get<PageResponse<Role>>('/nextrole/roles', {
    params: { page: 0, size: 20 }
  });
}
```

Özel bir istekte global yüklenme veya hata bildirimi kapatılabilir:

```ts
const context = new HttpContext()
  .set(SKIP_GLOBAL_LOADING, true)
  .set(SKIP_GLOBAL_ERROR_TOAST, true);
```

### Bildirimler

```ts
private readonly toasts = inject(ToastService);

this.toasts.success('Kayıt tamamlandı');
this.toasts.error('İşlem başarısız', 'Kayıt sırasında hata oluştu.');
```

### Global Arama Kaydı

Yeni bir modül arama kataloğuna çalışma zamanında öğe ekleyebilir:

```ts
const unregister = inject(GlobalSearchService).register([
  {
    id: 'nextrole-users',
    title: 'Kullanıcı rolleri',
    description: 'Kullanıcı rol atamalarını yönetin',
    route: '/home/nextrole/users',
    icon: 'RL',
    type: 'actions',
    keywords: ['rol', 'kullanıcı'],
    permission: 'nextrole.view'
  }
]);
```

Component kapanırken `unregister()` çağrılarak kayıt kaldırılabilir.

### Ortak UI Bileşenleri

- `nl-page-header`: Sayfa başlığı, açıklama ve aksiyon alanı
- `nl-empty-state`: Boş liste ve ilk kullanım ekranları
- `nl-status-badge`: Durum etiketleri

Ortak UI bileşenleri `@shared/ui` barrel export üzerinden içe aktarılabilir.

### Route Yetkisi

`/home` altındaki route verisine `permission` eklendiğinde erişim otomatik kontrol edilir:

```ts
{
  path: 'users',
  loadComponent: () => import('./users.component').then((m) => m.UsersComponent),
  data: { permission: 'nextid.users.view' }
}
```

## Çalıştırma

```bash
cd frontend
npm install
npm run start
```

Adres:

```text
https://nextlife.harran.edu.tr
```

Yerel geliştirmede `nextlife.harran.edu.tr` alanı `127.0.0.1` adresine
yönlendirilmelidir. Docker proxy alan adını frontend servisine aktarır.

## Build

```bash
npm run build
```

## Docker

```bash
docker build -t nextlife-angular-template .
docker run --rm -p 4200:80 nextlife-angular-template
```

## NextID Bağlantısı

Public tanıtım sayfası `/`, korumalı yönetim alanı `/home` adresindedir.

- `/home` oturum yoksa kullanıcıyı NextID girişine gönderir.
- Authorization Code + PKCE (`S256`) akışı kullanılır.
- Callback adresi `/auth/callback` yoludur.
- Access token API isteklerine otomatik eklenir ve süresi dolmadan yenilenir.
- Realm rolleri, client rolleri ve `groups` claim'i kullanıcı modeline aktarılır.
- Giriş öncesi istenen alt rota saklanır ve callback sonrasında aynı rotaya dönülür.
- Güvenli çıkış NextID oturumunu da sonlandırır.

Ortam ayarları:

```ts
auth: {
  url: 'https://login.harran.edu.tr',
  realm: 'harranuniversity',
  clientId: 'nextlife-web'
}
```

NextID tarafında `nextlife-web` public client oluşturulmalı; izinli redirect URI ve web origin değerleri NextID deposundaki `realm-config/nextid-access-model.json` içinde tanımlıdır.

## Menü Ekleme

Menüler buradan yönetilir:

```text
src/app/core/navigation/navigation.config.ts
```

Örnek:

```ts
{ label: 'NextLog', route: '/nextlog', icon: 'terminal', permission: 'nextlog.view' }
```

## Layout State

Layout davranışı buradan yönetilir:

```text
src/app/core/layout/layout-state.service.ts
```

Desteklenenler:

- Sol menü: expanded, collapsed, hidden
- Sağ panel: notifications, messages, tasks, help, hidden
- Sabitleme: leftSidebarPinned, rightPanelPinned
- Modlar: normal, content-fullscreen, browser-fullscreen, presentation
- Kullanıcı tercihi: localStorage

## Not

Bu template doğrudan uygulama geliştirmek için temel alınmalıdır. NextRole ve NextLog ilk modüller olarak bu yapı üzerinden geliştirilebilir.
