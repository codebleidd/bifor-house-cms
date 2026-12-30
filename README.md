# Bifor House CMS

Strona [biforhouse.pl](https://biforhouse.pl) — lokal BYOB w Krakowie (konsole, simracing,
planszówki, dart) — zbudowana jako **biblioteka bloków** w Payload CMS 3.

Redaktor nie edytuje sztywnych szablonów: składa każdą stronę z 12 gotowych bloków
wybieranych z wizualnego pickera w panelu admina.

## Stack

- Payload CMS 3.90 + PostgreSQL (`@payloadcms/db-postgres`, `push` w dev, migracje w prod)
- Next.js 16 App Router, React 19, komponenty serwerowe
- Tailwind CSS v4 (konfiguracja CSS-first w `@theme` — brak `tailwind.config`)
- Radix UI (dialog, accordion, navigation menu, select)
- TypeScript strict; propsy bloków pochodzą z generowanego `src/payload-types.ts`

## Wymagania

Node 22, pnpm 12, Docker (dla lokalnego Postgresa).

## Uruchomienie

```bash
pnpm install
pnpm db:up          # Postgres 17 w Dockerze (docker-compose.yml)
pnpm dev            # http://localhost:3000, panel: /admin
pnpm seed           # opcjonalnie: admin + globalsy + 5 stron demo
```

## Zmienne środowiskowe

Utwórz plik `.env` w katalogu głównym:

| Zmienna                  | Opis                                                                                                              |
| ------------------------ | ----------------------------------------------------------------------------------------------------------------- |
| `DATABASE_URL`           | Connection string do Postgresa, np. `postgres://bifor:bifor@127.0.0.1:5432/bifor_house` (zgodny z docker-compose) |
| `PAYLOAD_SECRET`         | Losowy sekret do podpisywania tokenów Payload                                                                     |
| `NEXT_PUBLIC_SERVER_URL` | Publiczny adres serwisu, np. `http://localhost:3000`                                                              |
| `SEED_ADMIN_EMAIL`       | E-mail konta administratora tworzonego przez `pnpm seed`                                                          |
| `SEED_ADMIN_PASSWORD`    | Hasło tego konta                                                                                                  |
| `RESEND_API_KEY`         | Klucz API Resend                                                                                                  |
| `EMAIL_FROM`             | Nadawca, domyślnie `rezerwacje@biforhouse.pl`. Domena musi mieć w Resend status Verified                          |
| `BOOKING_EMAIL_TO`       | Skrzynka, na którą trafiają zgłoszenia. Bez niej formularz zwraca błąd                                            |
| `TELEGRAM_BOT_TOKEN`     | Token bota z @BotFather. Bez niego lub bez ID czatu powiadomienia są pomijane                                     |
| `TELEGRAM_CHAT_ID`       | Czat lub grupa, do której bot wysyła powiadomienia. Najpierw naciśnij Start albo dodaj bota do grupy              |

Statystyki (Umami) włączają się, gdy ustawione są `UMAMI_SCRIPT_URL` i `UMAMI_WEBSITE_ID`.
Strony są generowane statycznie, więc obie zmienne muszą być dostępne podczas `pnpm build`.

Opcjonalnie: `PREVIEW_SECRET` (podgląd wersji roboczych), `CRON_SECRET` (zadania cykliczne).

## Struktura

```
src/
  app/(frontend)/           layout, globals.css, [[...slug]], /api/booking
  app/(payload)/            panel administracyjny
  booking/                  zgłoszenia: walidacja, treść e-maila, limit wysyłki
  blocks/
    index.ts                rejestr: blockConfigs / blockComponents / inlineBlockSlugs
    RenderBlocks.tsx        mapuje page.layout na komponenty
    shared/                 pola admina, mapy klas Tailwind, CtaButton, BlockMedia
    <Nazwa>/                config.ts (schemat) + Component.tsx (render)
  collections/              Pages, Media, Users
  globals/                  Navigation, Footer, SiteSettings
  components/               Navbar, Footer, BookingDialog/Provider, RichText, Placeholder…
  fields/                   defaultLexical (bazowy edytor), richTextEditor (edytor główny)
  hooks/                    rewalidacja stron i globalsów
  seed/                     dane startowe
```

## Zgłoszenia i prywatność

- Formularz wysyła e-mail przez `/api/booking`. Zgłoszeń nie zapisujemy w bazie ani w logach.
- Limit to 5 zgłoszeń na adres IP w 10 minut, liczony w pamięci jednego procesu. Reverse proxy
  musi dopisywać adres klienta na końcu `X-Forwarded-For` (Nginx:
  `proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;`). Bez tego wszyscy goście
  mają wspólny limit.
- Mapa Google wczytuje się dopiero po kliknięciu. Nowe osadzenia i skrypty, które zapisują pliki
  cookie, wymagają zgody odwiedzającego i zmiany polityki prywatności.
- Administratora danych i stronę polityki ustawia się w panelu: Ustawienia lokalu.

## Dodanie nowego bloku

1. `src/blocks/<Nazwa>/config.ts` — nazwany eksport `<Nazwa>`, `slug`, `interfaceName`,
   `imageURL: '/block-previews/<slug>.svg'`, grupa `appearance`.
2. `src/blocks/<Nazwa>/Component.tsx` — nazwany eksport `<Nazwa>Block`, komponent serwerowy.
3. Dwa importy i dwa wpisy w `src/blocks/index.ts`.
4. `pnpm generate:types` i miniaturka w `public/block-previews/`.

Nic więcej nie trzeba podpinać — `blocks/index.ts` jest jedynym rejestrem.

## Skrypty

| Komenda                                | Działanie                          |
| -------------------------------------- | ---------------------------------- |
| `pnpm dev`                             | serwer deweloperski                |
| `pnpm build` / `pnpm start`            | build produkcyjny i serwer         |
| `pnpm generate:types`                  | regeneracja `src/payload-types.ts` |
| `pnpm generate:importmap`              | regeneracja import mapy panelu     |
| `pnpm migrate:create` / `pnpm migrate` | migracje bazy                      |
| `pnpm seed`                            | dane startowe                      |
| `pnpm typecheck` / `pnpm lint`         | kontrola typów i lint              |
| `pnpm test:int` / `pnpm test:e2e`      | testy Vitest i Playwright          |

## Konwencje

- Brak dynamicznych nazw klas Tailwind — każdy wariant to literał w `blocks/shared/styles.ts`.
- Tokeny designu żyją w `@theme` w `src/app/(frontend)/globals.css`.
- Bloki są komponentami serwerowymi; `'use client'` tylko w interaktywnych liściach.
- Etykiety w panelu są po polsku, identyfikatory w kodzie po angielsku.
- Każdy blok renderuje wspólną grupę `appearance` przez `sectionClass()`.
- Media są opcjonalne — brak zdjęcia to `Placeholder`, nigdy zepsuty layout.
