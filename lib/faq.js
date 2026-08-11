// Knowledge base for the on-site assistant.
//
// To add an answer: drop another object into the array for the language you
// want. `match` is a list of plain words — if any of them appear in what the
// visitor typed, the answer is used. Put the more specific entries first.

const sr = [
  {
    id: "cena",
    q: "Koliko košta?",
    match: ["cena", "cene", "kosta", "košta", "ponud", "placan", "plaćan", "popust", "racun", "račun"],
    a: "Cena zavisi od visine jarbola, boje i toga da li vam treba i zastava. Pošaljite upit preko forme na dnu strane ili pozovite +381 11 21 31 520 — javljamo se sa ponudom.",
  },
  {
    id: "visine",
    q: "Koje visine jarbola imate?",
    match: ["visin", "metar", "metra", "koliko visok", "koliko su visoki"],
    a: "U standardnoj ponudi su beli jarboli od 6, 8, 10 i 12 metara. Nestandardne visine radimo po posebnoj narudžbini.",
  },
  {
    id: "komplet",
    q: "Šta dobijam uz jarbol?",
    match: ["komplet", "dobij", "uz jarbol", "oprema", "sadrzi", "sadrži", "kugla", "kanap", "mehaniz", "anker"],
    a: "Jarbol se isporučuje sa okretnim mehanizmom i kuglom, bravicom za kanap, kanapom sa kukom za zastavu i anker pločom sa ankerima — bazom jarbola.",
  },
  {
    id: "montaza",
    q: "Koliko traje montaža?",
    match: ["montaz", "montaž", "postavlj", "ugrad", "koliko traje", "beton", "jama", "temelj"],
    a: "Montaža se izvodi u roku od 72 sata, nakon što se obezbedi osnova. Anker ploča ide u jamu dubine 110 cm i širine 0,4 × 0,4 m ispunjenu svežom betonskom masom. Na objektu je moguća i drugačija montaža.",
  },
  {
    id: "materijal",
    q: "Od čega su jarboli napravljeni?",
    match: [
      "od cega", "od čega", "poliester", "staklen", "vlakn", "konus",
      "elastic", "elastič", "napravljen", "izradjen", "izrađen",
      "materijal jarbol", "sastav", "od kog materijala",
    ],
    a: "Jarboli su od poliestera sa unutrašnjom strukturom od staklenih vlakana. Konusnog su oblika i blago elastični, pa zastava leprša i pri slabom vetru.",
  },
  {
    id: "zastave",
    q: "Da li radite zastave po narudžbini?",
    match: ["zastav", "stamp", "štamp", "logo", "narudzb", "narudžb", "platno", "materijal", "svila", "saten"],
    a: "Da. Zastave za eksterijer radimo od poliesterskog platna 100 g/m² rešetkaste strukture, u tehnici digitalne štampe, sa bojama otpornim na UV zračenje. Za enterijer radimo poliamid, saten, svilu i druge materijale u punom koloru.",
  },
  {
    id: "atest",
    q: "Imate li atest i garanciju?",
    match: ["atest", "garanc", "sertifik", "kvalitet", "kirilo", "savic", "savić"],
    a: "Imamo atest za kvalitet jarbola Instituta „Kirilo Savić“ Beograd, br. 664 od 22.03.2005. Zajedno sa švedskim proizvođačem dajemo garanciju do 5 godina, uz pravilno rukovanje i održavanje.",
  },
  {
    id: "boje",
    q: "Mogu li dobiti jarbol u drugoj boji?",
    match: ["boja", "boje", "boji", "beli", "bela", "crni", "crne", "crna", "sivi", "plavi", "zeleni", "farb", "nijans", "obojen"],
    a: "Standardna boja jarbola je bela. Druge boje i nijanse isporučujemo kao posebnu narudžbinu.",
  },
  {
    id: "lokacija",
    q: "Gde se nalazite?",
    match: ["gde ste", "gde se", "nalaz", "adres", "lokacij", "radno vreme", "kada rad", "dolaz", "beograd", "mapa", "kako do vas"],
    a: "Omladinskih brigada 22, 11070 Novi Beograd. Radno vreme je ponedeljak–petak od 08 do 16 časova. Telefon: +381 11 21 31 520.",
  },
  {
    id: "ostalo",
    q: "Radite li banere i reklamne panoe?",
    match: ["baner", "bilbord", "pano", "roll", "plakat", "reklam", "enterijer", "galanterij"],
    a: "Da. Radimo banere, bilborde, reklamne panoe, „roll up“ panoe, plakate i ostalu galanteriju, kao i jarbole za enterijer — svečane podne sa postoljem i zidne.",
  },
  {
    id: "gnosac",
    q: "Šta je „G“ nosač?",
    match: ["g nosac", "g nosač", "nosac", "nosač", "otvoren", "bez vetra", "slab vetar"],
    a: "„G“ nosač je nosač u obliku ćiriličnog slova G koji drži zastavu stalno otvorenom. Preporučujemo ga na mestima gde su vazdušna strujanja slaba.",
  },
  {
    id: "kontakt",
    q: "Kako da vas kontaktiram?",
    match: ["kontakt", "telefon", "mejl", "mail", "posalj", "pošalj", "zov", "poziv", "broj"],
    a: "Telefoni: +381 11 21 31 520, +381 11 21 43 551, +381 64 137 53 98. E-pošta: office@limexcoop.com.",
  },
];

const en = [
  {
    id: "price",
    q: "How much does it cost?",
    match: ["price", "cost", "quote", "how much", "budget", "pay", "discount"],
    a: "The price depends on the pole height, the colour and whether you also need a flag. Send an enquiry through the form at the bottom of the page or call +381 11 21 31 520 and we will come back with a quote.",
  },
  {
    id: "heights",
    q: "What pole heights do you offer?",
    match: ["height", "metre", "meter", "how tall"],
    a: "The standard range is white poles of 6, 8, 10 and 12 metres. Non-standard heights are made to order.",
  },
  {
    id: "kit",
    q: "What comes with the pole?",
    match: ["come with", "comes with", "included", "include", "what comes", "kit", "fitting", "equipment", "ball", "rope", "halyard", "swivel", "anchor"],
    a: "Each pole ships with a swivel mechanism and ball finial, a halyard lock, a halyard with a hook for the flag, and an anchor plate with anchors — the pole base.",
  },
  {
    id: "install",
    q: "How long does installation take?",
    match: ["install", "mount", "how long", "concrete", "pit", "foundation"],
    a: "Installation is completed within 72 hours once the base is ready. The anchor plate goes into a pit 110 cm deep and 0.4 × 0.4 m wide filled with fresh concrete. Alternative mounting on a building is also possible.",
  },
  {
    id: "material",
    q: "What are the poles made of?",
    match: [
      "made of", "made from", "polyester", "fibregla", "fiberglass",
      "glass fib", "tapered", "conical", "flexib", "what material",
    ],
    a: "The poles are polyester with an internal glass-fibre structure. They are tapered and slightly flexible, so the flag flies even in a light breeze.",
  },
  {
    id: "flags",
    q: "Do you make custom flags?",
    match: ["flag", "print", "logo", "custom", "fabric", "silk", "satin", "material"],
    a: "Yes. Outdoor flags are made from 100 g/m² open-mesh polyester using digital printing, with UV-resistant colours on both sides. For indoor use we work with polyamide, satin, silk and other fabrics in full colour.",
  },
  {
    id: "cert",
    q: "Do you have certification and a warranty?",
    match: ["certif", "warrant", "guarantee", "quality", "kirilo", "savic"],
    a: "We hold a quality certificate from the Kirilo Savić Institute in Belgrade, no. 664 of 22 March 2005. Together with our Swedish manufacturer we offer a warranty of up to 5 years with proper handling and maintenance.",
  },
  {
    id: "colour",
    q: "Can I get a pole in another colour?",
    match: ["colour", "color", "white", "black", "grey", "gray", "paint", "shade", "painted"],
    a: "White is the standard colour. Other colours and shades are supplied as a special order.",
  },
  {
    id: "location",
    q: "Where are you located?",
    match: ["where", "address", "located", "location", "opening", "hours", "visit", "belgrade", "map", "find you"],
    a: "Omladinskih brigada 22, 11070 New Belgrade, Serbia. Open Monday to Friday, 8 am to 4 pm. Phone: +381 11 21 31 520.",
  },
  {
    id: "extras",
    q: "Do you make banners and display panels?",
    match: ["banner", "billboard", "panel", "roll", "poster", "advert", "indoor", "display"],
    a: "Yes. We produce banners, billboards, advertising panels, roll-up displays, posters and other promotional items, as well as indoor flagpoles — ceremonial floor poles with a base, and wall-mounted ones.",
  },
  {
    id: "bracket",
    q: "What is the “G” bracket?",
    match: ["bracket", "g brack", "open", "no wind", "light wind", "still"],
    a: "It is a bracket shaped like the Cyrillic letter G that holds the flag permanently open. We recommend it where air movement is weak.",
  },
  {
    id: "contact",
    q: "How can I reach you?",
    match: ["contact", "phone", "email", "mail", "call", "reach", "number"],
    a: "Phone: +381 11 21 31 520, +381 11 21 43 551, +381 64 137 53 98. Email: office@limexcoop.com.",
  },
];

const knowledge = { sr, en };

// Questions offered as chips the moment the panel opens.
export const defaultSuggestions = {
  sr: ["visine", "komplet", "montaza", "lokacija"],
  en: ["heights", "kit", "install", "location"],
};

export function getEntries(locale) {
  return knowledge[locale] || knowledge.sr;
}

export function getSuggestions(locale) {
  const entries = getEntries(locale);
  const ids = defaultSuggestions[locale] || defaultSuggestions.sr;
  return ids.map((id) => entries.find((e) => e.id === id)).filter(Boolean);
}

function normalize(text) {
  return text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9\s]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

// Scores every entry against the visitor's text and returns the best match,
// or null when nothing is close enough to be worth answering.
export function findAnswer(text, locale) {
  const input = normalize(text);
  if (!input) return null;

  const entries = getEntries(locale);
  let best = null;
  let bestScore = 0;

  for (const entry of entries) {
    let score = 0;
    for (const term of entry.match) {
      const needle = normalize(term);
      if (needle && input.includes(needle)) {
        score += needle.length > 3 ? 2 : 1;
      }
    }
    if (score > bestScore) {
      bestScore = score;
      best = entry;
    }
  }

  return bestScore >= 2 ? best : null;
}
