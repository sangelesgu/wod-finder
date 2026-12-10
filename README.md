# Wod-Finder

Aplicació web desenvolupada amb Angular per explorar, consultar i filtrar entrenaments de CrossFit.

## Tecnologies utilitzades

- Angular 22
- TypeScript
- Node.js 24.15.0
- npm 11
- RxJS
- json-server 1.0.0-beta.15
- Reactive Forms
- Angular CDK

## Requisits previs

Per executar el projecte és necessari tenir instal·lats:

- Node.js 24.15.0 o superior
- npm
- Git

## Instal·lació

Clonar el repositori:

```bash
git clone https://github.com/sangelesgu/wod-finder.git
```

Accedir al directori:

```bash
cd wod-finder
```

Instal·lar les dependències:

```bash
npm install
```

## Execució del projecte

### 1. Arrencar l'API

En una primera terminal:

```bash
npm run api
```

L'API local estarà disponible a:

`http://localhost:3000/wods`

### 2. Arrencar Angular

En una segona terminal:

```bash
npx ng serve
```

L'aplicació estarà disponible a:

`http://localhost:4200`

## Estructura del projecte

```text
src/
└── app/
    ├── adapters/
    ├── components/
    ├── constants/
    ├── guards/
    │   └── auth.guard.ts
    ├── models/
    ├── pages/
    │   ├── about-page/
    │   ├── favorites-page/
    │   │   └── favorites.routes.ts
    │   ├── home-page/
    │   ├── login-page/
    │   ├── wod-detail-page/
    │   └── wod-page/
    ├── services/
    │   ├── auth.service.ts
    │   └── wod.service.ts
    └── validators/
```

La documentació tècnica es troba a la carpeta `docs/`:

- `models.md`: models de dades i adaptadors.
- `serveis.md`: serveis HTTP i gestió d'estats.
- `formularis.md`: formularis reactius, validacions i historial.

## Funcionalitats

- Consulta d'entrenaments mitjançant una API local.
- Cerca per nom amb coincidències parcials.
- Filtratge per categoria.
- Formularis reactius amb validacions síncrones i asíncrones.
- Historial de cerques persistent amb localStorage.
- Selecció d'entrenaments per consultar-ne els detalls.
- Gestió d'errors i reintent de peticions.

## Navegació i rutes

L'aplicació utilitza Angular Router amb una configuració standalone.

| Ruta         | Funcionalitat             | Accés    |
| ------------ | ------------------------- | -------- |
| `/home`      | Pàgina d'inici            | Públic   |
| `/wods`      | Llistat d'entrenaments    | Públic   |
| `/wods/:id`  | Detall d'un entrenament   | Públic   |
| `/favorites` | Entrenaments preferits    | Protegit |
| `/about`     | Informació de l'aplicació | Públic   |
| `/login`     | Inici de sessió           | Públic   |

### Estat de navegació

- S'utilitza `RouterLink` per a la navegació principal.
- `RouterLinkActive` identifica la ruta activa.
- Les migues de pa indiquen la secció actual.
- `ActivatedRoute` permet llegir els paràmetres de ruta i de consulta.
- `Router` permet fer navegació programàtica.
- Els `queryParams` conserven l'estat de cerca, categoria i pestanya del detall.

### Autenticació

L'aplicació incorpora una autenticació simulada mitjançant `AuthService`, que manté l'estat de sessió amb `signal`.

La ruta `/favorites` està protegida mitjançant el guard funcional `authGuard` (`CanActivateFn`).

Si l'usuari no està autenticat, és redirigit a `/login` amb el paràmetre `returnUrl`. Després d'un inici de sessió correcte, torna a la ruta que havia sol·licitat.

**Credencials de prova:**

- Usuari: `admin`
- Contrasenya: `1234`

També s'implementa el tancament de sessió.

## Serveis HTTP

El servei `WodService` centralitza les peticions HTTP:

- GET: obtenir entrenaments.
- POST: crear entrenaments.
- Cerca reactiva mitjançant RxJS i `switchMap`.

Les dades rebudes de l'API es transformen mitjançant `WodAdapter`.

## Branca de desenvolupament

Branca de treball de l'EAC4:

`ra4-navegacio`

## Comandes addicionals

Executar les proves:

```bash
npm test
```

Generar la compilació de producció:

```bash
npm run build
```

## Lazy Loading i Preloading

L'aplicació utilitza càrrega diferida de seccions mitjançant `loadChildren`.

La secció de Favorits disposa d'un fitxer de rutes propi:

- `src/app/pages/favorites-page/favorites.routes.ts`

La ruta principal `/favorites` carrega aquesta configuració mitjançant `loadChildren`, mantenint el guard d'autenticació.

### Estratègia de Preloading

A `app.config.ts` s'ha configurat:

`withPreloading(PreloadAllModules)`

Aquesta estratègia permet precargar les seccions configurades amb Lazy Loading després de la càrrega inicial de l'aplicació.

### Evidències del build

La compilació de producció genera chunks independents per a les diferents pàgines.

Exemples de chunks generats:

| Chunk                       | Mida original |
| --------------------------- | ------------: |
| `wod-page-component`        |      58,80 kB |
| `wod-detail-page-component` |       3,16 kB |
| `login-page-component`      |       2,08 kB |
| `favorites-page-component`  |     320 bytes |
| `favorites-routes`          |     121 bytes |
| `about-page-component`      |     308 bytes |
| `home-page-component`       |     305 bytes |

Aquests resultats permeten comprovar la separació de les pàgines i les rutes en fitxers JavaScript independents.

## Optimització del rendiment

L'aplicació incorpora diferents tècniques d'optimització del rendiment d'Angular.

### Change Detection amb OnPush

S'ha configurat l'estratègia `ChangeDetectionStrategy.OnPush` als components:

- `WodList`
- `WodCardComponent`

Aquesta estratègia redueix les comprovacions innecessàries de canvis, millorant el rendiment de la detecció de canvis.

### Virtual Scrolling amb Angular CDK

S'ha incorporat el mòdul `ScrollingModule` d'Angular CDK per implementar el desplaçament virtual del llistat d'entrenaments.

S'utilitza `cdk-virtual-scroll-viewport` juntament amb `*cdkVirtualFor` per renderitzar només els elements necessaris dins de l'àrea visible, evitant carregar tots els elements del llistat alhora.

També s'utilitza `trackByWodId` per identificar els elements mitjançant el seu identificador.

### Càrrega diferida amb @defer

S'ha implementat la directiva `@defer` amb el disparador `on viewport` al llistat d'entrenaments.

Això permet ajornar la càrrega del component `WodList` fins que la seva àrea sigui visible al viewport.

També s'han definit els blocs:

- `@placeholder`: mostra un missatge mentre el component encara no s'ha carregat.
- `@loading`: mostra un missatge durant la càrrega del component.

### Evidències del build de producció

La compilació de producció genera un chunk independent per al component del llistat:

| Chunk                | Mida original |
| -------------------- | ------------: |
| `wod-list-component` |      29,36 kB |

Aquesta separació confirma que el component del llistat es carrega de manera diferida mitjançant `@defer`.
