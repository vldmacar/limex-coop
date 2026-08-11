export const locales = ["sr", "en"];
export const defaultLocale = "sr";

export const company = {
  name: "LIMEX COOP d.o.o.",
  city: "Beograd",
  street: "Omladinskih brigada 22",
  postal: "11070 Novi Beograd",
  phones: ["+381 11 21 31 520", "+381 11 21 43 551", "+381 64 137 53 98"],
  emails: ["office@limexcoop.com", "limexcoop.d@mts.rs", "limexcoop.m@mts.rs"],
  sites: ["www.limexcoop.com", "www.jarboliizastave.com"],
  lat: 44.8203249,
  lng: 20.4088448,
};

// Domen sajta, na jednom mestu. Odavde ga uzimaju metadataBase, sitemap,
// robots i JSON-LD, pa se pred puštanje menja samo ovaj red.
export const siteUrl = "https://limexcoop.example.com";

// Verified Unsplash photo bases. Query string is appended in components.
export const photos = {
  // Row of flagpoles, European Commission, Brussels — Guillaume Périgois.
  hero: "https://images.unsplash.com/photo-1594810205183-18a8b0ce6c13",
  // Long row of flags in front of a building, Geneva — Gavin Li.
  poles: "https://images.unsplash.com/photo-1722073650943-fbebd9d244e1",
  // Flag on a pole against the sun, Chicago — Patrick Tomasso.
  flags: "https://images.unsplash.com/photo-1491796353378-c40d962d02de",
  // Swedish flag on a rooftop pole, Stockholm — David Groves.
  band: "https://images.unsplash.com/photo-1560869860-136092d43283",
};

const sr = {
  htmlLang: "sr",
  localeName: "Srpski",
  switchTo: "English",
  switchToShort: "EN",

  meta: {
    title: "Limex Coop — jarboli i zastave, Beograd",
    description:
      "Poliesterski jarboli po švedskoj tehnologiji, visine 6–12 m, sa kompletnom opremom i montažom u roku od 72 sata. Zastave u digitalnoj štampi. Beograd, od 1999.",
    ogAlt: "Limex Coop — poliesterski jarboli i zastave, Beograd",
    // Kratka odrednica delatnosti za JSON-LD i za sliku za deljenje.
    trade: "Jarboli i zastave",
  },

  nav: {
    home: "Početna",
    poles: "Jarboli",
    flags: "Zastave",
    install: "Montaža",
    contact: "Kontakt",
    offer: "Ponuda",
    location: "Lokacija",
    more: "Još",
    menu: "Meni",
    close: "Zatvori",
    top: "Na vrh",
  },

  hero: {
    eyebrow: "Proizvodnja po švedskoj tehnologiji · od 1999.",
    title: "Zastava koja leprša i kad vetra jedva da ima.",
    lead:
      "Poliesterski jarboli konusnog oblika, sa unutrašnjom strukturom od staklenih vlakana i blagom elastičnošću. Visine 6, 8, 10 i 12 metara, isporuka u kompletu i montaža u roku od 72 sata.",
    primary: "Zatražite ponudu",
    secondary: "Uporedite visine",
    imageAlt: "Zastava na jarbolu pod vedrim nebom",
  },

  facts: {
    title: "Ukratko",
    items: [
      { value: "1999.", label: "godina osnivanja" },
      { value: "2001.", label: "saradnja sa švedskim proizvođačima" },
      { value: "Atest 664", label: "Institut „Kirilo Savić“, 22.03.2005." },
      { value: "72 h", label: "rok montaže" },
      { value: "5 godina", label: "garancija na kvalitet" },
    ],
  },

  poles: {
    eyebrow: "Proizvodnja",
    title: "Jarboli",
    lead:
      "Jarboli su izrađeni od poliestera sa unutrašnjom strukturom od staklenih vlakana. Konusnog su oblika i blago elastični, što omogućava da zastava leprša i pri slabom vetru.",
    standard:
      "U standardnoj ponudi su beli jarboli visine 6, 8, 10 i 12 metara. Po posebnoj narudžbini isporučujemo druge boje i nijanse, kao i nestandardne visine.",
    comparatorTitle: "Uporedite visine",
    comparatorHint: "Dodirnite visinu za detalje.",
    scaleNote: "Prikaz je u razmeri. Silueta je visine 1,8 m.",
    selected: "Izabrano",
    heights: [
      { m: 6, use: "Ulaz u firmu, salon, manji poslovni objekat." },
      { m: 8, use: "Hotel, škola, sportski teren, benzinska stanica." },
      { m: 10, use: "Opština, tržni centar, industrijski krug." },
      { m: 12, use: "Reprezentativni objekti i veliki otvoreni platoi." },
    ],
    useLabel: "Tipična primena",
    imageAlt: "Niz jarbola sa zastavama ispred zgrade",
  },

  kit: {
    eyebrow: "Isporuka",
    title: "Šta dobijate uz jarbol",
    lead: "Svaki jarbol se isporučuje kao kompletan sklop, spreman za montažu.",
    items: [
      { name: "Okretni mehanizam", note: "Zastava prati vetar bez namotavanja." },
      { name: "Kugla na vrhu", note: "Završetak jarbola." },
      { name: "Bravica za kanap", note: "Zaključavanje kanapa na jarbolu." },
      { name: "Kanap sa kukom", note: "Za kačenje i podizanje zastave." },
      { name: "Anker ploča sa ankerima", note: "Ulazi u betonsku osnovu." },
      { name: "Baza jarbola", note: "Spoj jarbola i anker ploče." },
    ],
    colorNote:
      "Standardna boja jarbola je bela. Druge boje i nijanse radimo kao posebnu narudžbinu.",
  },

  flags: {
    eyebrow: "Proizvodnja",
    title: "Zastave",
    exteriorTitle: "Za eksterijer",
    exterior:
      "Poliestersko platno težine 100 g/m², rešetkaste strukture. Vazduh prolazi kroz zastavu, pa ona pravilno leprša i duže traje. Štampa je digitalna, a boje su obostrano intenzivne i otporne na UV zračenje.",
    interiorTitle: "Za enterijer",
    interior:
      "Prema narudžbini izrađujemo zastave od poliamida, satena, svile i drugih materijala, u punom koloru.",
    gTitle: "„G“ nosač zastave",
    g:
      "Nosač u obliku ćiriličnog slova G drži zastavu stalno otvorenom. Preporučujemo ga tamo gde su vazdušna strujanja slaba.",
    imageAlt: "Zastave koje lepršaju na jarbolu",
  },

  extras: {
    eyebrow: "Posebne narudžbine",
    title: "I sve ostalo što stoji uz zastavu",
    lead:
      "Pored jarbola i zastava za eksterijer, radimo i reklamnu galanteriju za enterijer i propagandne namene.",
    items: [
      "Jarboli za enterijer — svečani podni sa postoljem",
      "Zidni jarboli",
      "Baneri",
      "Bilbordi",
      "Reklamni panoi",
      "„Roll up“ panoi",
      "Plakati i reklamna galanterija",
      "Zastave za enterijer svih dimenzija",
    ],
  },

  install: {
    eyebrow: "Montaža",
    title: "Od dogovora do podignute zastave",
    lead:
      "Montaža se izvodi u roku od 72 sata, nakon što se u saradnji sa klijentom obezbedi adekvatna osnova za postavljanje jarbola.",
    steps: [
      {
        title: "Dogovor i izbor mesta",
        text: "Zajedno određujemo poziciju jarbola i način postavljanja na terenu ili na objektu.",
      },
      {
        title: "Iskop osnove",
        text: "Jama dubine 110 cm i širine 0,4 × 0,4 m na izabranoj poziciji.",
      },
      {
        title: "Betoniranje ankera",
        text: "Anker ploča sa ankerima postavlja se u jamu ispunjenu svežom betonskom masom. Na objektu je moguća i drugačija montaža.",
      },
      {
        title: "Postavljanje jarbola",
        text: "Jarbol se postavlja na pripremljenu osnovu i predaje spreman za upotrebu.",
      },
    ],
    certTitle: "Atest i garancija",
    cert:
      "Limex Coop d.o.o. poseduje atest za kvalitet jarbola koji je izdao Institut „Kirilo Savić“ Beograd, br. 664 od 22.03.2005. godine.",
    warranty:
      "Zajedno sa švedskim proizvođačem dajemo garanciju na kvalitet jarbola do 5 godina, uz uslov pravilnog rukovanja i održavanja u toku korišćenja.",
  },

  about: {
    eyebrow: "O nama",
    title: "Dvadeset i pet godina istog posla",
    p1:
      "Limex Coop d.o.o. osnovan je 1999. godine i posluje kao preduzeće za trgovinu i proizvodnu kooperaciju. Od 2001. sarađujemo sa švedskim proizvođačima jarbola od poliestera.",
    p2:
      "Danas je Limex Coop proizvođač poliesterskih jarbola po švedskoj tehnologiji, uz izradu zastava, banera, reklamnih panoa i ostale galanterije za reklamne i propagandne svrhe.",
  },

  contact: {
    eyebrow: "Kontakt",
    title: "Recite nam šta vam treba",
    lead:
      "Pošaljite upit ili nas pozovite. Za ponudu je dovoljno da znamo visinu jarbola, lokaciju i da li vam treba i zastava.",
    addressTitle: "Adresa",
    phoneTitle: "Telefon",
    emailTitle: "E-pošta",
    hoursTitle: "Radno vreme",
    hours: "Ponedeljak–petak, 08–16 h",
    weekend: "Subota i nedelja neradni dani",
    mapTitle: "Lokacija",
    directions: "Otvorite u Google mapama",
    form: {
      first: "Ime",
      last: "Prezime",
      email: "E-pošta",
      company: "Firma",
      phone: "Telefon",
      message: "Poruka",
      messagePlaceholder: "Visina jarbola, lokacija, da li vam treba i zastava…",
      submit: "Pošaljite upit",
      required: "Popunite ime, e-poštu i poruku.",
      demoTitle: "Ovo je probna verzija sajta",
      demoText:
        "Poruka nije poslata jer forma još nije povezana. Pozovite nas na +381 11 21 31 520 ili pišite na office@limexcoop.com.",
      reset: "Nazad na formu",
    },
  },

  footer: {
    tagline: "Poliesterski jarboli i zastave. Beograd, od 1999.",
    rights: "Sva prava zadržana.",
    demo: "Probna verzija sajta.",
    photos: "Fotografije: Unsplash",
  },

  chat: {
    fabLabel: "Otvorite pomoć",
    title: "Pitajte nas",
    subtitle: "Odgovaramo na osnovna pitanja o jarbolima i zastavama.",
    greeting:
      "Dobar dan. Ovde možete brzo proveriti visine, opremu i rok montaže. Izaberite pitanje ili napišite svoje.",
    suggestionsLabel: "Česta pitanja",
    placeholder: "Napišite pitanje…",
    send: "Pošaljite",
    close: "Zatvorite",
    fallback:
      "Na to nemam spreman odgovor. Pozovite nas na +381 11 21 31 520 ili probajte neko od ovih pitanja:",
    disclaimer: "Automatski odgovori. Za ponudu nas pozovite.",
  },

  preview: {
    fabLabel: "Izgled sajta",
    title: "Izaberite izgled",
    lead: "Tri predloga. Izaberite onaj koji vam najviše odgovara — izbor se pamti.",
    note: "Privremeni alat — uklanja se kada se dizajn potvrdi.",
    confirm: "Potvrdite izbor",
    confirmed: "Izbor je sačuvan — pošaljite ga svom programeru.",
    themes: {
      clean: { name: "Clean", desc: "Belo, mirno, dokumentarno." },
      modern: { name: "Modern", desc: "Tamno, kontrastno, sa naglaskom." },
      limex: { name: "Limex", desc: "Švedsko plavo i mesing." },
    },
  },
};

const en = {
  htmlLang: "en",
  localeName: "English",
  switchTo: "Srpski",
  switchToShort: "SR",

  meta: {
    title: "Limex Coop — flagpoles and flags, Belgrade",
    description:
      "Polyester flagpoles built with Swedish technology, 6–12 m tall, delivered complete and installed within 72 hours. Digitally printed flags. Belgrade, since 1999.",
    ogAlt: "Limex Coop — polyester flagpoles and flags, Belgrade",
    trade: "Flagpoles and flags",
  },

  nav: {
    home: "Home",
    poles: "Flagpoles",
    flags: "Flags",
    install: "Installation",
    contact: "Contact",
    offer: "Products",
    location: "Location",
    more: "More",
    menu: "Menu",
    close: "Close",
    top: "Back to top",
  },

  hero: {
    eyebrow: "Made with Swedish technology · since 1999",
    title: "A flag that flies even when the wind barely does.",
    lead:
      "Conical polyester flagpoles with an internal fibreglass structure and a slight flex. Heights of 6, 8, 10 and 12 metres, delivered complete and installed within 72 hours.",
    primary: "Request a quote",
    secondary: "Compare heights",
    imageAlt: "A flag on a flagpole against a clear sky",
  },

  facts: {
    title: "At a glance",
    items: [
      { value: "1999", label: "founded" },
      { value: "2001", label: "partnership with Swedish manufacturers" },
      { value: "Cert. 664", label: "Kirilo Savić Institute, 22 March 2005" },
      { value: "72 h", label: "installation time" },
      { value: "5 years", label: "quality warranty" },
    ],
  },

  poles: {
    eyebrow: "Manufacturing",
    title: "Flagpoles",
    lead:
      "Our flagpoles are made of polyester with an internal fibreglass structure. They are conical and slightly elastic, which lets the flag fly even in a light breeze.",
    standard:
      "The standard range covers white poles of 6, 8, 10 and 12 metres. Other colours, shades and non-standard heights are made to order.",
    comparatorTitle: "Compare heights",
    comparatorHint: "Tap a height for details.",
    scaleNote: "Drawn to scale. The figure is 1.8 m tall.",
    selected: "Selected",
    heights: [
      { m: 6, use: "Company entrance, showroom, smaller office building." },
      { m: 8, use: "Hotel, school, sports ground, petrol station." },
      { m: 10, use: "Municipality, shopping centre, industrial site." },
      { m: 12, use: "Landmark buildings and large open plazas." },
    ],
    useLabel: "Typical use",
    imageAlt: "A long row of flagpoles with flags in front of a building",
  },

  kit: {
    eyebrow: "What ships",
    title: "What comes with the pole",
    lead: "Every flagpole ships as a complete assembly, ready for installation.",
    items: [
      { name: "Swivel mechanism", note: "The flag follows the wind without wrapping." },
      { name: "Ball finial", note: "Finishes the top of the pole." },
      { name: "Halyard lock", note: "Secures the rope to the pole." },
      { name: "Halyard with hook", note: "For attaching and raising the flag." },
      { name: "Anchor plate with anchors", note: "Set into the concrete base." },
      { name: "Pole base", note: "Joins the pole to the anchor plate." },
    ],
    colorNote:
      "White is the standard colour. Other colours and shades are made to order.",
  },

  flags: {
    eyebrow: "Manufacturing",
    title: "Flags",
    exteriorTitle: "Outdoor",
    exterior:
      "Polyester fabric of 100 g/m² with an open mesh structure. Air passes through the flag, so it flies properly and lasts longer. Printing is digital, with colours that stay strong on both sides and resist UV light.",
    interiorTitle: "Indoor",
    interior:
      "Made to order in polyamide, satin, silk and other fabrics, in full colour.",
    gTitle: "The “G” flag bracket",
    g:
      "A bracket shaped like the Cyrillic letter G that holds the flag permanently open. We recommend it where air movement is weak.",
    imageAlt: "Flags flying on a flagpole",
  },

  extras: {
    eyebrow: "Made to order",
    title: "And everything that stands beside a flag",
    lead:
      "Besides outdoor flagpoles and flags, we produce indoor and promotional display items.",
    items: [
      "Indoor flagpoles — ceremonial floor poles with a base",
      "Wall-mounted poles",
      "Banners",
      "Billboards",
      "Advertising panels",
      "Roll-up displays",
      "Posters and promotional items",
      "Indoor flags in any size",
    ],
  },

  install: {
    eyebrow: "Installation",
    title: "From agreement to a raised flag",
    lead:
      "Installation is completed within 72 hours, once a suitable base for the pole has been prepared together with the client.",
    steps: [
      {
        title: "Agree on the position",
        text: "We choose the pole position and the mounting method together, on the ground or on the building.",
      },
      {
        title: "Excavate the base",
        text: "A pit 110 cm deep and 0.4 × 0.4 m wide at the chosen position.",
      },
      {
        title: "Set the anchors in concrete",
        text: "The anchor plate is placed into the pit filled with fresh concrete. Alternative mounting is possible on a building.",
      },
      {
        title: "Raise the pole",
        text: "The pole is fitted to the prepared base and handed over ready for use.",
      },
    ],
    certTitle: "Certification and warranty",
    cert:
      "Limex Coop d.o.o. holds a quality certificate for its flagpoles issued by the Kirilo Savić Institute, Belgrade, no. 664 of 22 March 2005.",
    warranty:
      "Together with our Swedish manufacturer we provide a quality warranty of up to 5 years, subject to proper handling and maintenance.",
  },

  about: {
    eyebrow: "About us",
    title: "Twenty-five years of the same work",
    p1:
      "Limex Coop d.o.o. was founded in 1999 and operates in trade and manufacturing cooperation. Since 2001 we have worked with Swedish manufacturers of polyester flagpoles.",
    p2:
      "Today Limex Coop manufactures polyester flagpoles using Swedish technology, alongside flags, banners, advertising panels and other promotional display items.",
  },

  contact: {
    eyebrow: "Contact",
    title: "Tell us what you need",
    lead:
      "Send an enquiry or call us. For a quote we only need the pole height, the location, and whether you also need a flag.",
    addressTitle: "Address",
    phoneTitle: "Phone",
    emailTitle: "Email",
    hoursTitle: "Opening hours",
    hours: "Monday–Friday, 8 am – 4 pm",
    weekend: "Closed on weekends",
    mapTitle: "Location",
    directions: "Open in Google Maps",
    form: {
      first: "First name",
      last: "Last name",
      email: "Email",
      company: "Company",
      phone: "Phone",
      message: "Message",
      messagePlaceholder: "Pole height, location, whether you also need a flag…",
      submit: "Send enquiry",
      required: "Fill in your name, email and message.",
      demoTitle: "This is a preview site",
      demoText:
        "The message was not sent because the form is not connected yet. Call us on +381 11 21 31 520 or write to office@limexcoop.com.",
      reset: "Back to the form",
    },
  },

  footer: {
    tagline: "Polyester flagpoles and flags. Belgrade, since 1999.",
    rights: "All rights reserved.",
    demo: "Preview site.",
    photos: "Photography: Unsplash",
  },

  chat: {
    fabLabel: "Open help",
    title: "Ask us",
    subtitle: "Quick answers about flagpoles and flags.",
    greeting:
      "Hello. You can check heights, fittings and installation time here. Pick a question or write your own.",
    suggestionsLabel: "Common questions",
    placeholder: "Type your question…",
    send: "Send",
    close: "Close",
    fallback:
      "I don't have an answer ready for that. Call us on +381 11 21 31 520, or try one of these:",
    disclaimer: "Automated answers. Call us for a quote.",
  },

  preview: {
    fabLabel: "Site design",
    title: "Choose a design",
    lead: "Three proposals. Pick the one that feels right — your choice is saved.",
    note: "Temporary tool — it will be removed once the design is approved.",
    confirm: "Confirm this choice",
    confirmed: "Choice saved — share it with your developer.",
    themes: {
      clean: { name: "Clean", desc: "White, quiet, documentary." },
      modern: { name: "Modern", desc: "Dark, high contrast, accented." },
      limex: { name: "Limex", desc: "Swedish blue and brass." },
    },
  },
};

const dictionaries = { sr, en };

export function getDictionary(locale) {
  return dictionaries[locale] || dictionaries[defaultLocale];
}
