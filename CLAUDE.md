# CLAUDE.md — Web.Administrador.UI.Angular.V2

Panel de administración empresarial para **Karma Corp**.

---

## Stack Tecnológico

| Tecnología | Versión | Rol |
|------------|---------|-----|
| Angular | 20.3.16 | Framework principal |
| TypeScript | 5.8.2 | Lenguaje |
| RxJS | 7.8.1 | Programación reactiva |
| Bootstrap | 5.x (via Metronic bundle) | Grid, componentes, utilidades CSS |
| Metronic | assets en `/public/assets/` | Tema enterprise UI sobre Bootstrap |
| Tailwind CSS | 4.1.11 | Utilidades CSS adicionales |
| ag-grid-angular | 35.3.1 | Tablas de datos empresariales |
| @ng-select/ng-select | 20.7.0 | Selectores avanzados |
| SweetAlert2 | 11.26.17 | Alertas y diálogos |

> **Bootstrap** no es una dependencia npm directa. Se incluye a través de los bundles de Metronic:
> - `public/assets/plugins/global/plugins.bundle.css`
> - `public/assets/css/style.bundle.css`
>
> Las clases Bootstrap (`fw-semibold`, `d-flex`, `gap-2`, `text-muted`, etc.) y el atributo `data-bs-theme` para dark/light mode están disponibles en toda la app.

---

## Arquitectura

### Standalone Components (obligatorio)
- **Sin NgModule** en todo el proyecto
- Todo componente debe tener `standalone: true`
- Imports explícitos en cada componente

### Lazy Loading (obligatorio para features)
```typescript
// Para módulos de feature
loadChildren: () => import('./features/MiFeature/mi-feature.routes').then(m => m.MI_FEATURE_ROUTES)

// Para componentes individuales
loadComponent: () => import('./pages/mi-page/mi-page.component').then(m => m.MiPageComponent)
```

### Change Detection
- **Zoneless**: `provideZonelessChangeDetection()` activo en `app.config.ts`
- Usar `OnPush` en componentes nuevos
- Usar **Signals** (`signal`, `computed`, `effect`) para estado local — no `BehaviorSubject`

### Guards (Functional)
```typescript
// src/app/features/Auth/guards/Auth.Guard.ts
export const AuthGuard: CanActivateFn = ...
export const publicGuard: CanActivateFn = ...
```

### Interceptors (Functional)
- `authInterceptor` — agrega `Authorization: Bearer {token}`, maneja 401
- `loggingInterceptor` — envía logs a Loki (excluye requests a 'loki')

---

## Estructura de Carpetas

```
src/app/
├── core/
│   ├── interceptors/       # auth.interceptor.ts, logging.interceptor.ts
│   ├── models/             # menu.model.ts (Modulo, Seccion, Opcion)
│   └── services/           # log.service.ts, menu.service.ts, metronic-init.service.ts
│
├── features/               # Módulos de negocio (lazy loaded)
│   ├── Auth/               # Login, Reset Password
│   ├── Main/               # Home/Dashboard
│   ├── GestionInventarios/ # Productos, Categorías
│   └── GestionSeguridad/   # (en construcción)
│
├── layouts/
│   ├── auth/               # Wrapper para páginas públicas
│   └── main/               # Header + Aside + RouterOutlet (app autenticada)
│
├── partials/               # Componentes del layout (topbar, aside, notificaciones)
│
└── shared/
    └── components/         # Componentes reutilizables de negocio (ver abajo)
```

---

## Componentes Shared Disponibles

Antes de crear un componente nuevo, verificar si ya existe en `src/app/shared/components/`:

| Componente | Selector | Descripción |
|------------|----------|-------------|
| `ButtonKarmaComponent` | `app-button-karma` | Botón con variantes, loading, disabled |
| `InputFieldKarmaComponent` | `app-input-field-karma` | Input con FormControl y validación |
| `CardKarmaComponent` | `app-card-karma` | Card estilizada |
| `DropdownMenuComponent` | `app-dropdown-menu` | Dropdown con cierre al click afuera |
| `LoadingOverlayComponent` | `app-loading-overlay` | Spinner de carga |
| `InputFieldSearchComponent` | `app-input-field-search` | Search con ng-select |
| `LogoKarmaComponent` | `app-logo-karma` | Logo de la app |

---

## Rutas

```
/auth           → AuthLayout (publicGuard: si hay token → /app/home)
  /             → LoginPageComponent
  /reset-password → ResetPasswordPageComponent

/app            → MainLayout
  /home         → HomeComponent
  /gestion-inventarios
    /           → MainPageComponent
    /producto   → ProductoPageComponent
```

**Metadata de rutas** — el HeaderComponent lee `data` de cada ruta:
```typescript
data: { title: 'Mi Página', module: 'MiModulo', section: 'MiSeccion' }
```

---

## Entornos

| Entorno | apiUrl | Archivo |
|---------|--------|---------|
| dev | `http://localhost:7000` | `environment.ts` |
| test | `https://ApiTest:9000` | `environment.test.ts` |
| prod | `https://ApiProd:9000` | `environment.prod.ts` |

API de seguridad: `https://localhost:9001/api/GestionSeguridad/`

---

## Autenticación

- Token JWT en `localStorage` con key `'token'` (formato `'Bearer ...'`)
- Refresh token en `localStorage` key `'refresh-token'` (no implementado aún)
- Usuario en `localStorage` key `'user'` (JSON)
- `authInterceptor` inyecta el token en cada request HTTP
- 401 → limpia localStorage → redirect `/login`

---

## Temas (Dark/Light Mode)

- `ThemeToggleService` en `src/app/partials/theme-toggle/`
- Persiste en `localStorage` key `'kt-theme-mode'`
- Aplica `data-bs-theme` y `data-kt-theme-mode` en el `<html>`
- CSS custom properties en `:root` y `[data-bs-theme="dark"]` en `styles.scss`

---

## Iconos

Metronic incluye su propia fuente de iconos. Prefijos disponibles:
- `ki-filled` — iconos rellenos
- `ki-duotone` — iconos bicolor
- `ki-outline` — iconos contorno

```html
<i class="ki-filled ki-search fs-2"></i>
```

---

## Convenciones de Código

- **Signals sobre BehaviorSubject** para estado local en componentes
- **OnPush** en todos los componentes nuevos
- **Functional guards/interceptors** — no clases
- **No NgModule** — standalone siempre
- Sin comentarios salvo que el WHY no sea obvio
- Reactive Forms (`ReactiveFormsModule`) — no Template Driven

---

## Notas Pendientes / Bugs Conocidos

- `AuthGuard` está **comentado** en las rutas de `/app` — protección desactivada
- `environment.prod.ts` tiene `production: false` (debería ser `true`)
- Refresh token definido en interfaces pero **no implementado**
- `LogService` envía logs a Loki de forma fire-and-forget (ignora errores)

---

## Comandos

```bash
npm start           # ng serve (dev)
npm run build       # ng build (prod)
npm test            # ng test (karma)
npm run watch       # ng build --watch
```
