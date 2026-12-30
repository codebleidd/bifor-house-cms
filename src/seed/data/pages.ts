import type { RequiredDataFromCollectionSlug } from 'payload'

import { richText } from '../richText'

type SeedPage = RequiredDataFromCollectionSlug<'pages'>

const MAPS_EMBED =
  'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2563.0!2d19.937!3d50.069!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x47165b2754c4f257%3A0xdd4ac0a74a1285a5!2sBifor%20House!5e0!3m2!1spl!2spl!4v1707086008405'

const games = (names: string[]) => names.map((name) => ({ name }))

/** Start — heroNeon, marqueeTicker, textWithMedia, activityGrid, statsBar, mapEmbed. */
export const homePage: SeedPage = {
  title: 'Start',
  slug: 'home',
  _status: 'published',
  layout: [
    {
      blockType: 'heroNeon',
      badge: 'LOKAL BYOB · KRAKÓW',
      lineOne: 'Bifor',
      lineTwo: 'House',
      subheading:
        'Świetna zabawa w przystępnej cenie. Konsole, simracing, dart i planszówki — w samym sercu Krakowa.',
      ctas: [
        { label: '► ZAREZERWUJ', type: 'booking', variant: 'lime' },
        { label: 'CENNIK', type: 'custom', url: '/cennik', variant: 'outline' },
      ],
      effects: { showGrid: true, showOrbs: true, fullHeight: true },
    },
    {
      blockType: 'marqueeTicker',
      items: [
        { text: 'PS5' },
        { text: 'SIMRACING' },
        { text: 'DART' },
        { text: 'PLANSZÓWKI' },
        { text: 'BYOB' },
        { text: 'IMPREZY' },
      ],
      separator: '✦',
      speed: 22,
      accent: 'purple',
    },
    {
      blockType: 'textWithMedia',
      kicker: '// CO TO ZA MIEJSCE?',
      heading: 'Wpadnij na bifora — i zostań na dłużej.',
      body: richText(
        'Bifor House to lokal BYOB w centrum Krakowa: przynosisz własny alkohol, my dajemy konsole, symulatory, tarcze i półkę planszówek.',
        'Klimat domówki, ceny za stanowisko, a nie za osobę. Idealne na start wieczoru, urodziny albo kawalerski.',
      ),
      ctas: [{ label: 'ZOBACZ ATRAKCJE', type: 'custom', url: '/#atrakcje', variant: 'outline' }],
      placeholderLabel: 'ZDJĘCIE WNĘTRZA LOKALU',
      mediaPosition: 'right',
      aspect: '4/3',
      accent: 'cyan',
      appearance: { anchorId: 'o-lokalu' },
    },
    {
      blockType: 'activityGrid',
      kicker: '// NASZE ATRAKCJE',
      heading: 'Co tu można porobić?',
      autoNumber: true,
      accent: 'lime',
      minCardWidth: 280,
      appearance: { anchorId: 'atrakcje' },
      items: [
        {
          name: 'Konsole',
          accent: 'purple',
          desc: 'Szeroki wybór gier na PS5 — wielkie single i kanapowe co-opy. Każdy znajdzie coś dla siebie.',
        },
        {
          name: 'Simracing',
          accent: 'cyan',
          desc: 'Bugatti Veyron na Nürburgringu czy Golf 2 po lotnisku? U nas sprawdzisz, jak to jest.',
        },
        {
          name: 'Dart',
          accent: 'lime',
          desc: 'Turniejowe tarcze do steela i regularne turnieje z nagrodami.',
        },
        {
          name: 'Planszówki',
          accent: 'purple',
          desc: 'Klasyka gatunku — wybierz coś z naszej oferty albo przynieś własne gry.',
        },
        {
          name: 'Imprezy',
          accent: 'cyan',
          desc: 'Urodziny, kawalerski, impreza firmowa czy zwykła domówka. Nie pożałujesz.',
        },
        {
          name: 'BYOB',
          accent: 'lime',
          desc: 'Bring Your Own Bottle — wejście z własnym alkoholem. Taniej się już nie da.',
        },
      ],
    },
    {
      blockType: 'statsBar',
      appearance: { paddingTop: 'none' },
      items: [
        { value: 'BYOB', label: 'Własny alkohol gratis', accent: 'lime' },
        { value: '4', label: 'Główne atrakcje pod jednym dachem', accent: 'cyan' },
        { value: 'PS5', label: 'Najnowsze tytuły na konsole', accent: 'purple' },
        { value: '100%', label: 'Klimatu domówki', accent: 'lime' },
      ],
    },
    {
      blockType: 'mapEmbed',
      kicker: '// MAPKA DOJAZDU',
      heading: 'W samym centrum Krakowa',
      addressLine: 'ul. Krowoderska 58/4, Kraków',
      addressNote: 'Wejście od ulicy Św. Teresy',
      accent: 'cyan',
      darkFilter: true,
      mapPosition: 'right',
      embedUrl: MAPS_EMBED,
      ctas: [{ label: 'ZAPLANUJ WIZYTĘ', type: 'booking', variant: 'cyan' }],
      appearance: { anchorId: 'kontakt' },
    },
  ],
}

/** Cennik — pageHeader, pricingGrid, faqAccordion, ctaBanner. */
export const cennikPage: SeedPage = {
  title: 'Cennik',
  slug: 'cennik',
  _status: 'published',
  layout: [
    {
      blockType: 'pageHeader',
      kicker: '// CENNIK',
      heading: 'Taniej się już nie da.',
      intro:
        'Pełny dostęp do atrakcji w przystępnej cenie. Wejście z własnym alkoholem zawsze gratis.',
      accent: 'lime',
    },
    {
      blockType: 'pricingGrid',
      accent: 'lime',
      appearance: { paddingTop: 'small' },
      items: [
        {
          name: 'Konsole PS5',
          price: '39 zł *',
          unit: '/ godz. · stanowisko',
          note: 'Do 4 padów, pełna biblioteka gier.',
          accent: 'purple',
        },
        {
          name: 'Simracing',
          price: '49 zł *',
          unit: '/ godz. · kokpit',
          note: 'Kierownica, pedały i fotel kubełkowy.',
          accent: 'cyan',
        },
        {
          name: 'Dart elektroniczny',
          price: '29 zł *',
          unit: '/ godz. · tarcza',
          note: 'Do 8 graczy, tryby turniejowe.',
          accent: 'lime',
        },
        {
          name: 'Planszówki',
          price: '15 zł *',
          unit: '/ osoba',
          note: 'Dostęp do całej biblioteki gier.',
          accent: 'purple',
        },
        {
          name: 'Pakiet imprezowy',
          price: 'od 99 zł *',
          unit: '/ osoba',
          note: 'Min. 6 osób, łączymy atrakcje.',
          accent: 'cyan',
          highlight: true,
        },
        {
          name: 'BYOB',
          price: '0 zł',
          unit: 'gratis',
          note: 'Przynieś własny alkohol. Zawsze.',
          accent: 'lime',
        },
      ],
      footnote: '* CENY ORIENTACYJNE — POTWIERDŹ AKTUALNĄ OFERTĘ PRZY REZERWACJI.',
    },
    {
      blockType: 'faqAccordion',
      heading: 'Częste pytania',
      accent: 'cyan',
      appearance: { paddingTop: 'small' },
      items: [
        {
          question: 'Czy naprawdę mogę przynieść własny alkohol?',
          answer: 'Tak — BYOB to podstawa Bifor House. Nie doliczamy żadnej opłaty korkowej.',
        },
        {
          question: 'Czy trzeba rezerwować?',
          answer:
            'W tygodniu zwykle nie, ale w piątki i soboty stanowiska schodzą szybko. Rezerwacja przez formularz zajmuje minutę.',
        },
        {
          question: 'Jak rozliczacie czas?',
          answer: 'Za stanowisko, nie za osobę. Na PS5 gracie w czwórkę za jedną stawkę.',
        },
      ],
    },
    {
      blockType: 'ctaBanner',
      heading: 'Organizujesz imprezę?',
      body: 'Urodziny, kawalerski, impreza firmowa — przygotujemy pakiet skrojony pod Twoją grupę.',
      layout: 'split',
      accent: 'lime',
      appearance: { paddingTop: 'small' },
      ctas: [{ label: 'NAPISZ DO NAS', type: 'booking', variant: 'lime' }],
    },
  ],
}

/** O nas — pageHeader, textWithMedia, statsBar, richTextSection, ctaBanner. */
export const oNasPage: SeedPage = {
  title: 'O nas',
  slug: 'o-nas',
  _status: 'published',
  layout: [
    {
      blockType: 'pageHeader',
      kicker: '// O NAS',
      heading: 'Domówka, której nie chcesz kończyć.',
      accent: 'cyan',
    },
    {
      blockType: 'textWithMedia',
      heading: 'Miejsce dla tych, którzy lubią dobrze zacząć wieczór',
      body: richText(
        'Zaczęło się od jednej konsoli i za małego mieszkania. Dziś Bifor House to kilkanaście stanowisk, kokpit simracingowy, tarcze do darta i półka planszówek, która nie mieści się już na jednej ścianie.',
        'Zasady są proste: przynosisz, co chcesz pić, my ogarniamy resztę.',
      ),
      placeholderLabel: 'ZDJĘCIE EKIPY / KLIMATU',
      aspect: '3/4',
      mediaPosition: 'right',
      accent: 'cyan',
      appearance: { paddingTop: 'small' },
    },
    {
      blockType: 'statsBar',
      appearance: { paddingTop: 'none' },
      items: [
        { value: 'BYOB', label: 'Własny alkohol gratis', accent: 'lime' },
        { value: '4', label: 'Główne atrakcje pod jednym dachem', accent: 'cyan' },
        { value: 'PS5', label: 'Najnowsze tytuły na konsole', accent: 'purple' },
        { value: '100%', label: 'Klimatu domówki', accent: 'lime' },
      ],
    },
    {
      blockType: 'richTextSection',
      width: 'narrow',
      appearance: { paddingTop: 'small' },
      content: richText(
        'Regulamin w skrócie: wstęp od 18 lat, szanujemy sprzęt i sąsiadów, a zarezerwowane stanowisko czeka 15 minut.',
      ),
    },
    {
      blockType: 'ctaBanner',
      heading: 'Wpadnij i sprawdź sam.',
      layout: 'center',
      accent: 'purple',
      appearance: { paddingTop: 'none' },
      ctas: [
        { label: '► ZAREZERWUJ', type: 'booking', variant: 'lime' },
        { label: 'JAK DOJECHAĆ', type: 'custom', url: '/#kontakt', variant: 'outline' },
      ],
    },
  ],
}

/** Lista gier — pageHeader, gameList, ctaBanner. */
export const listaGierPage: SeedPage = {
  title: 'Lista gier',
  slug: 'lista-gier',
  _status: 'published',
  layout: [
    {
      blockType: 'pageHeader',
      kicker: '// LISTA GIER',
      heading: 'Wybierz swój level.',
      intro:
        'Nie znalazłeś ulubionej? Przynieś własną grę albo płytę — gramy w to, na co macie ochotę.',
      accent: 'purple',
    },
    {
      blockType: 'gameList',
      accent: 'purple',
      appearance: { paddingTop: 'small' },
      groups: [
        {
          title: 'Konsole · PS5',
          accent: 'cyan',
          numbered: true,
          games: games([
            'EA SPORTS FC 25',
            'Mortal Kombat 1',
            'Gran Turismo 7',
            'Tekken 8',
            'It Takes Two',
            'Call of Duty: MWIII',
            'Rocket League',
            'Overcooked! 2',
            'EA SPORTS UFC 5',
            'Street Fighter 6',
            'NBA 2K25',
            'Gang Beasts',
          ]),
        },
        {
          title: 'Planszówki',
          accent: 'lime',
          numbered: true,
          games: games([
            'Catan',
            'Carcassonne',
            'Ticket to Ride',
            'Dixit',
            'Codenames',
            '7 Wonders',
            'Munchkin',
            'Jungle Speed',
            'Splendor',
            'Azul',
            'Pandemic',
            'Cluedo',
          ]),
        },
      ],
    },
    {
      blockType: 'ctaBanner',
      heading: 'Masz ochotę na konkretny tytuł?',
      body: 'Napisz w rezerwacji, co chcecie ograć — odpalimy go na Wasze przyjście.',
      layout: 'split',
      accent: 'cyan',
      appearance: { paddingTop: 'none' },
      ctas: [{ label: 'ZAREZERWUJ STANOWISKO', type: 'booking', variant: 'cyan' }],
    },
  ],
}

export const PRIVACY_POLICY_SLUG = 'polityka-prywatnosci'

/** Polityka prywatności — pageHeader, richTextSection. Needs a legal review before launch. */
export const privacyPolicyPage: SeedPage = {
  title: 'Polityka prywatności',
  slug: PRIVACY_POLICY_SLUG,
  _status: 'published',
  layout: [
    {
      blockType: 'pageHeader',
      kicker: '// RODO',
      heading: 'Polityka prywatności',
      intro: 'Jakie dane zbieramy, po co i jakie masz prawa.',
      accent: 'cyan',
    },
    {
      blockType: 'richTextSection',
      width: 'narrow',
      appearance: { paddingTop: 'small' },
      content: richText(
        '## Kto jest administratorem danych',
        'Administratorem Twoich danych osobowych jest Fenrir Michał Tombarkiewicz, Dolina 11, 30-222 Kraków, NIP 6772354787, REGON 369050673.',
        'W sprawach dotyczących danych osobowych napisz na adres biforhouse@gmail.com.',
        '## Formularz zgłoszenia',
        'Gdy wysyłasz zgłoszenie, przetwarzamy podane przez Ciebie dane: imię i nazwisko, numer telefonu, datę wizyty, liczbę osób i wybraną atrakcję, a jeśli je podasz, także adres e-mail, godzinę i dodatkowe informacje. Prosimy, nie wpisuj tam danych wrażliwych, np. o zdrowiu.',
        'Używamy ich, aby odpowiedzieć na zgłoszenie i ustalić szczegóły wizyty, czyli podjąć na Twoje żądanie działania przed zawarciem umowy (art. 6 ust. 1 lit. b RODO). Możemy ich też użyć do ustalenia, dochodzenia lub obrony roszczeń, co jest naszym prawnie uzasadnionym interesem (art. 6 ust. 1 lit. f RODO).',
        'Podanie danych jest dobrowolne, ale bez pól wymaganych nie możemy przyjąć zgłoszenia.',
        '## Jak długo przechowujemy dane',
        'Zgłoszenia przechowujemy do 6 miesięcy od planowanej wizyty, a jeśli do niej nie dojdzie, do 6 miesięcy od ostatniego kontaktu. Dane z dokumentów księgowych przechowujemy przez okres wymagany przepisami prawa. Strona nie zapisuje zgłoszeń w swojej bazie danych.',
        '## Komu przekazujemy dane',
        'Dane powierzamy dostawcom, którzy pomagają nam prowadzić stronę i korespondencję: OVH (hosting strony), Resend (wysyłka wiadomości z formularza) i Google (skrzynka e-mail Gmail).',
        'Resend i Google mogą przetwarzać dane poza Europejskim Obszarem Gospodarczym, w tym w USA. Odbywa się to na podstawie decyzji Komisji Europejskiej stwierdzającej odpowiedni stopień ochrony (Data Privacy Framework) lub standardowych klauzul umownych.',
        '## Bezpieczeństwo strony',
        'Aby chronić formularz przed spamem, przez około 10 minut od wysłania zgłoszenia pamiętamy adres IP, z którego je wysłano. Adres IP może też trafić do logów serwera. Robimy to w ramach naszego prawnie uzasadnionego interesu, jakim jest bezpieczeństwo strony (art. 6 ust. 1 lit. f RODO).',
        '## Statystyki i pliki cookie',
        'Do statystyk odwiedzin używamy narzędzia Umami, które działa na naszym serwerze i nie zapisuje plików cookie. Pokazuje nam ono zbiorcze dane, np. liczbę odwiedzin i źródła ruchu. Korzystamy z niego w ramach prawnie uzasadnionego interesu, jakim jest ulepszanie strony (art. 6 ust. 1 lit. f RODO).',
        'Mapa Google wczytuje się dopiero po kliknięciu przycisku „Pokaż mapę”. Google otrzymuje wtedy m.in. Twój adres IP i może zapisać własne pliki cookie na zasadach opisanych w swojej polityce prywatności.',
        '## Twoje prawa',
        'Masz prawo dostępu do swoich danych, ich sprostowania, usunięcia, ograniczenia przetwarzania i przenoszenia, a także prawo sprzeciwu wobec przetwarzania opartego na prawnie uzasadnionym interesie. Aby z nich skorzystać, napisz na adres podany wyżej.',
        'Możesz też złożyć skargę do Prezesa Urzędu Ochrony Danych Osobowych (uodo.gov.pl).',
        'Nie podejmujemy wobec Ciebie decyzji w sposób zautomatyzowany i nie profilujemy Cię.',
      ),
    },
  ],
}

export const seedPages: SeedPage[] = [
  homePage,
  cennikPage,
  oNasPage,
  listaGierPage,
  privacyPolicyPage,
]
