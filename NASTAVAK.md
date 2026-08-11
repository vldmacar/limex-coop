# Nastavak rada

Gde smo stali i šta ide dalje. `CLAUDE.md` drži pravila projekta — ovaj fajl drži
redosled posla.

## Prva poruka za Claude Code

Otvorite folder u VSCode, pokrenite `claude`, i pošaljite:

> Pročitaj CLAUDE.md i NASTAVAK.md. Zatim pokreni `npm run check` i `npm run build`
> da vidiš da li je projekat zdrav, i javi mi stanje pre nego što bilo šta menjaš.

Ako oba prođu, projekat je onakav kakav je predat.

## Redosled

Poređano po tome šta blokira šta, ne po težini.

### 1. Klijent bira dizajn — pre svega ostalog

Sve dok tema nije zaključana, svaka izmena stila radi se tri puta. Pošaljite klijentu
link, neka klikne dugme dole levo i izabere između **Limex**, **Clean** i **Modern**.

Kad odluči: uklonite prekidač po uputstvu iz README-a (tri koraka), prebacite vrednosti
izabrane teme u `:root` u `app/globals.css`, obrišite preostala dva `[data-theme]`
bloka i suvišne fontove iz `fontHref` u `app/layout.js`.

*Gotovo kada:* u projektu nema fajla `ClientPreviewSwitcher.js`, a sajt izgleda isto
kao pre uklanjanja.

### 2. Forma mora da šalje poruku

Najveći nedostatak. Sajt trenutno tiho guta upite — gore je nego da forme nema.

Najlakše bez backenda: Formspree ili Resend preko Route Handlera
(`app/api/kontakt/route.js`). Ako se uvodi env promenljiva, upisati je i u Vercel
Project Settings, inače produkcija puca a lokal radi.

*Gotovo kada:* poslat test upit stigne na `office@limexcoop.com`, prazna polja i
neispravan mejl se odbijaju, a posetilac vidi jasnu poruku i kad slanje ne uspe.

### 3. Prave fotografije

Unsplash slike su rupa u kredibilitetu — prodajete jarbole, a na sajtu su tuđi.
Tražite od klijenta 6–10 snimaka postavljenih jarbola, po mogućstvu odozdo prema nebu
i sa vidljivom montažom.

Stavite ih u `public/slike/`, promenite `photos` u `lib/dictionaries.js` na lokalne
putanje i prebacite `<img>` na `next/image` (sada nije korišćen jer su slike sa
udaljenog domena).

*Gotovo kada:* nijedna adresa u `photos` ne pokazuje na `images.unsplash.com`.

### 4. Potvrditi izmišljeni tekst

`t.poles.heights` sadrži primere primene po visinama koje sam ja predložio, ne klijent.
Neka ih prođe i ispravi. Isto važi za sve marketinške rečenice u herou.

### 5. SEO osnova — urađeno, ostaje domen

Postavljeno: `app/sitemap.js`, `app/robots.js`, `og:image` koji se crta iz podataka
(`app/[locale]/opengraph-image.js`), `hreflang` za sr/en sa `x-default` na srpski, i
JSON-LD `LocalBusiness` u `app/[locale]/layout.js` — sa adresom, tri telefona,
koordinatama i godinom osnivanja.

**Radno vreme namerno nije upisano** jer ga nemamo od klijenta. Kad ga pošalje, dodaje
se `openingHoursSpecification` u `businessSchema`.

Ostaje jedan potez: `siteUrl` u `lib/dictionaries.js` pokazuje na
`limexcoop.example.com`. Dok se ne zameni pravim domenom, sitemap, robots i JSON-LD
objavljuju adrese koje ne postoje — gore nego da ih nema.

*Gotovo kada:* `curl https://pravi-domen/sitemap.xml` vraća dve adrese sa tim domenom,
a Google Rich Results Test prihvata `LocalBusiness` bez greške.

### 6. Sitnice pred puštanje

- Favicon i logo od klijenta (sada je `app/icon.svg`, moj crtež)
- Lighthouse prolaz, posebno kontrast na tamnoj temi
- Provera na stvarnom telefonu: donja navigacija, agent, mapa
- Dugme agenta i prekidač dizajna (`bottom-[86px]`) još odskaču kad se otvori
  tastatura — donja navigacija je sređena, ona dva nisu
- Vercel Analytics ako klijent hoće brojke

## Ideje za kasnije

Ne rade se sad, ali vredi da stoje zapisane: galerija referenci sa lokacijama,
kalkulator preporučene dimenzije zastave prema visini jarbola, PDF sa specifikacijom
za preuzimanje, i pravi AI agent umesto skriptovanog kad se skupi dovoljno pitanja
iz prakse.

## Ako se agent proširuje

Skriptovani bot je namerno glup i to je u redu dok pokriva česta pitanja. Kad
odgovora bude preko dvadesetak, ili kad ljudi počnu da pišu pitanja koja ne pogađa,
razmotrite pravi model. Zamenjuje se samo `findAnswer` u `lib/faq.js` — sve ostalo
ostaje. Tada treba API ključ i env promenljiva, što do sada nije bilo potrebno.
