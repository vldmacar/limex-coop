# Limex Coop — probni sajt

Jednostrani sajt za Limex Coop d.o.o. (jarboli i zastave, Beograd), na srpskom i
engleskom, sa tri predloga dizajna koje klijent bira uživo.

## Pokretanje

```bash
npm install
npm run dev
```

Otvorite http://localhost:3000 — preusmerava na `/sr`. Engleska verzija je na `/en`.

Produkcijski build:

```bash
npm run build
npm start
```

## Deploy na Vercel

1. `git init && git add -A && git commit -m "Limex Coop"`
2. Napravite prazan repozitorijum na GitHub-u i pushujte.
3. Na vercel.com → **Add New → Project** → izaberite repozitorijum.
4. Bez ijedne izmene podešavanja kliknite **Deploy**. Nema promenljivih okruženja
   ni API ključeva.

## Šta gde stoji

| Putanja | Sadržaj |
| --- | --- |
| `lib/dictionaries.js` | Sav tekst, na oba jezika, plus podaci firme i adrese fotografija |
| `lib/faq.js` | Pitanja i odgovori agenta |
| `lib/themes.js` | Spisak tri dizajna |
| `app/globals.css` | Boje, tipografija i zaobljenja svake teme |
| `components/` | Sekcije sajta |

### Menjanje teksta

Sve rečenice su u `lib/dictionaries.js`, u dva objekta — `sr` i `en`. Ne treba
dirati komponente.

### Dodavanje odgovora agentu

U `lib/faq.js` dopišite objekat u niz za odgovarajući jezik:

```js
{
  id: "isporuka",
  q: "Koliko traje isporuka?",
  match: ["isporuk", "rok", "kada stize"],
  a: "Rok isporuke je …",
}
```

`match` su obični delovi reči — ako se bilo koji pojavi u pitanju posetioca,
koristi se taj odgovor. Dijakritika i velika slova se zanemaruju.

Prva četiri pitanja koja se nude po otvaranju biraju se u `defaultSuggestions`
na dnu istog fajla.

## Izbor dizajna

Dugme dole levo otvara panel sa tri predloga — **Limex**, **Clean** i **Modern**.
Izbor se pamti u pregledaču klijenta, pa ostaje i posle osvežavanja stranice.

Kada klijent odluči:

1. Obrišite `components/ClientPreviewSwitcher.js`
2. Obrišite njegov `import` i `<ClientPreviewSwitcher t={t} />` iz `app/[locale]/page.js`
3. U `app/globals.css` prebacite vrednosti izabrane teme u `:root` blok i obrišite
   preostala dva `[data-theme="…"]` bloka
4. U `app/layout.js` obrišite skriptu koja čita `cps-theme` i suvišne fontove iz
   `fontHref`

## Napomene pre puštanja u rad

- **Forma za upit ne šalje poruku.** Prikazuje objašnjenje i broj telefona.
  Povežite je sa servisom po izboru (Formspree, Resend, Vercel Forms) pre nego što
  sajt ode uživo.
- **Fotografije su sa Unsplash-a**, kao privremena zamena. Zamenite ih snimcima
  stvarnih radova — to je jedina stvar koja ovom sajtu najviše nedostaje.
- **Primeri primene po visinama** (6 m → ulaz u firmu itd.) su predlog teksta,
  nisu preuzeti sa postojećeg sajta. Proverite ih sa klijentom.
- Ostali podaci — visine, oprema u kompletu, dimenzije jame, atest br. 664,
  garancija, adresa i telefoni — preuzeti su sa limexcoop.com i jarboliizastave.com.

## Provere

```bash
npm run check          # i18n parnost + pitanja agenta
npm run check:images   # da li fotografije stvarno postoje
```

Za nastavak rada u VSCode: `CLAUDE.md` (pravila projekta) i `NASTAVAK.md` (redosled posla).
