# CLAUDE.md — Limex Coop

Kontekst projekta. Pročitaj ovo pre prve izmene.

## Šta je ovo

Probni jednostrani sajt za **Limex Coop d.o.o.** (Omladinskih brigada 22, Novi Beograd) —
proizvodnja poliesterskih jarbola po švedskoj tehnologiji i izrada zastava, od 1999.

Sadržaj je preuzet sa klijentovih postojećih sajtova: `limexcoop.com` i
`jarboliizastave.com`. Sajt je u fazi pregleda — klijent još nije izabrao dizajn.

## Stack

Next.js 15 (App Router) · React 19 · Tailwind 3 · **običan JavaScript, ne TypeScript**.

Nema drugih zavisnosti i **to je namerno**. Nema state biblioteke, nema UI kita, nema
i18n paketa, nema backenda. Pre nego što dodaš ijedan paket, pitaj — projekat treba da
ostane nešto što se na Vercelu deployuje bez ijednog podešavanja i bez env promenljivih.

```
app/[locale]/page.js     sve sekcije se sastavljaju ovde
lib/dictionaries.js      SAV tekst (sr + en), podaci firme, domen, adrese fotografija
lib/faq.js               znanje agenta
lib/themes.js            spisak tri dizajna
app/globals.css          boje, tipografija, zaobljenja — po temi
components/              sekcije
scripts/check.mjs        provere
```

SEO fajlovi su ugrađeni u Next i sami se generišu: `app/sitemap.js`, `app/robots.js`,
`app/[locale]/opengraph-image.js` (slika za deljenje), a JSON-LD `LocalBusiness` je u
`app/[locale]/layout.js`. Svi vuku domen iz `siteUrl` u `lib/dictionaries.js`.

## Četiri pravila koja se ne krše

Ovo su ograničenja iz kojih ceo sajt izvlači doslednost. Ako ih prekršiš, nešto puca
tiho — vidi se tek u pregledaču, i to obično tek na drugoj temi ili drugom jeziku.

**1. Nijedan tekst ne ide u komponentu.** Sve rečenice žive u `lib/dictionaries.js`, u
oba objekta — `sr` i `en`. Komponente primaju `t` i čitaju iz njega. Dodaješ li novu
rečenicu, dodaješ je na **oba** mesta, odmah, u istom potezu. Ovo važi i za tekst koji
se ne vidi na stranici: `<title>`, meta opis i tekst na slici za deljenje su u `t.meta`.

**2. Nijedna boja ne ide u komponentu kao hex.** Boje se koriste isključivo preko
Tailwind imena koja gađaju CSS varijable (`text-ink`, `bg-brand`, `border-line`,
`text-muted`, `bg-surface`, `text-accent`, `text-onbrand`) ili preko
`rgb(var(--brand))` u inline SVG. Hardkodovan `#hex` znači da prekidač tema na tom
mestu ne radi — a to je cela poenta ove faze projekta.

Dva izuzetka, oba namerna. **Boje srpske zastave** (`--flag-red`, `--flag-blue`,
`--flag-white`, koristi ih `FlagMark.js`) definisane su jednom u `:root` i nijedna
tema ih ne menja — to je činjenica o zastavi, ne odluka o dizajnu. **Slika za deljenje**
(`opengraph-image.js`) crta se izvan pregledača, gde CSS varijable ne postoje, pa uzima
vrednosti iz `themes.js`; nema šta da menja temu jer se slika generiše jednom.

**3. Svaka izmena mora da preživi sve tri teme i oba jezika.** Teme su `limex`
(podrazumevana), `clean` i `modern` — poslednja je tamna, pa proveri kontrast. Jezici
su `/sr` i `/en`. Nemački dugačke reči ne postoje, ali engleski tekst ume da bude
30% duži od srpskog i lomi uske dugmiće.

**4. `localStorage` se koristi samo za `cps-theme`.** Ništa drugo se ne pamti u
pregledaču bez razgovora.

## Provera pre nego što kažeš da je gotovo

```bash
npm run check          # i18n parnost + 32 pitanja agenta
npm run check:images   # dodatno: da li fotografije stvarno postoje (traži mrežu)
npm run build          # da li se uopšte builduje
```

`npm run check` je napisan zato što su se u ovom projektu već desile tačno te greške:
neproverene adrese fotografija koje vraćaju 404, i ključ koji postoji u srpskom a ne i
u engleskom. Skripta ih hvata za sekundu, pregledač za pola sata.

Kad dodaš odgovor u `lib/faq.js`, dodaj i pitanje u listu `expected` u
`scripts/check.mjs`. Agent je jednostavan i lako se pokvari: prag je **2 poena**, reč
duža od 3 slova nosi 2, kraća 1 — što znači da ključna reč od tri slova sama po sebi
**nikada** ne pokreće odgovor. Zbog toga su „gde" i „crn" ranije propadali.

## Šta ne diraj bez pitanja klijenta

Ovi podaci su preuzeti sa klijentovih sajtova i nisu izmišljeni. Ako ih menjaš, menjaš
činjenice o firmi:

- visine 6, 8, 10 i 12 m; standardna boja bela
- sadržaj kompleta: okretni mehanizam i kugla, bravica za kanap, kanap sa kukom, anker ploča
- montaža za 72 sata; jama 110 cm dubine, 0,4 × 0,4 m
- atest Instituta „Kirilo Savić" Beograd, **br. 664 od 22.03.2005.**
- garancija do 5 godina
- adresa, tri telefona, tri mejla, koordinate

**Izuzetak:** primeri primene po visinama u `t.poles.heights` (6 m → ulaz u firmu i
slično) **jesu** predlog teksta, nisu sa klijentovog sajta. Treba ih potvrditi.

## Poznati nedostaci

Zapisano da se ne bi „otkrivalo" ponovo:

- **Forma za upit ne šalje ništa.** Prikaže potvrdu i to je sve. Blokira puštanje uživo.
- **Fotografije su sa Unsplash-a**, privremeno. Treba snimci stvarnih radova.
- **Prekidač dizajna je privremen.** Uputstvo za uklanjanje u tri koraka je u README-u.
- `siteUrl` u `lib/dictionaries.js` je `limexcoop.example.com` — zameniti pravim
  domenom. Dok se ne zameni, sve SEO adrese pokazuju na nepostojeći sajt.
- **Lebdeća dugmad skaču sa tastaturom.** Donja navigacija se skloni kad se tastatura
  otvori (`visualViewport`, u `BottomNav.js`), ali dugme agenta i prekidač dizajna stoje
  na `bottom-[86px]` i još uvek odskaču. Chat panel traži drugačije rešenje jer njegovo
  polje za unos mora da ostane vidljivo dok se kuca.

## Tok rada

VSCode → GitHub → Vercel. Bez env promenljivih, bez API ključeva. Deploy je import
repozitorijuma i klik na Deploy.

## Kako da radiš na ovome

Radi u malim koracima i posle svakog pusti `npm run check`. Ako nešto ne radi, nađi
uzrok pre nego što popraviš — u ovom projektu su dve „očigledne" greške imale uzrok
u pragu bodovanja, a ne tamo gde su se videle. I ako nisi siguran da li je podatak
činjenica sa klijentovog sajta ili nečiji predlog, pitaj umesto da pretpostaviš.
