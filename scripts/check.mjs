// Provere koje hvataju greske koje se inace vide tek u pregledacu.
//
//   npm run check          i18n parnost + agent (bez mreze)
//   npm run check:images   dodatno proverava da li fotografije stvarno postoje
//
// Izlazni kod je 1 ako nesto padne, pa moze i u CI.

import { readFileSync, readdirSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const dict = await import(join(root, "lib/dictionaries.js"));
const faq = await import(join(root, "lib/faq.js"));

let failures = 0;
const ok = (m) => console.log("  ok    " + m);
const bad = (m) => {
  failures += 1;
  console.log("  FAIL  " + m);
};

// ---------------------------------------------------------------- i18n
console.log("\ni18n");

const sr = dict.getDictionary("sr");
const en = dict.getDictionary("en");

function paths(o, p = "") {
  let out = [];
  for (const k of Object.keys(o)) {
    const v = o[k];
    const np = p ? `${p}.${k}` : k;
    if (v && typeof v === "object" && !Array.isArray(v)) out = out.concat(paths(v, np));
    else out.push(np);
  }
  return out;
}

const inSr = new Set(paths(sr));
const inEn = new Set(paths(en));
const onlySr = [...inSr].filter((x) => !inEn.has(x));
const onlyEn = [...inEn].filter((x) => !inSr.has(x));

if (onlySr.length) bad(`postoji samo u sr: ${onlySr.join(", ")}`);
if (onlyEn.length) bad(`postoji samo u en: ${onlyEn.join(", ")}`);
if (!onlySr.length && !onlyEn.length) ok(`sr i en imaju iste kljuceve (${inSr.size})`);

// Svaki t.nesto.nesto koji komponente koriste mora da postoji u oba jezika.
const files = [];
for (const d of ["components", "app", "app/[locale]"]) {
  for (const f of readdirSync(join(root, d))) {
    if (f.endsWith(".js")) files.push(join(root, d, f));
  }
}

const used = new Set();
for (const f of files) {
  const src = readFileSync(f, "utf8");
  for (const m of src.matchAll(/\bt\.([A-Za-z0-9_]+(?:\.[A-Za-z0-9_]+)*)/g)) used.add(m[1]);
}

const get = (o, p) => p.split(".").reduce((a, k) => (a == null ? undefined : a[k]), o);
const missing = [];
for (const k of [...used].sort()) {
  if (get(sr, k) === undefined) missing.push(`sr: t.${k}`);
  if (get(en, k) === undefined) missing.push(`en: t.${k}`);
}
if (missing.length) bad(`komponente traze kljuceve kojih nema:\n        ${missing.join("\n        ")}`);
else ok(`svih ${used.size} kljuceva koje komponente koriste postoji u oba jezika`);

// ---------------------------------------------------------------- agent
console.log("\nAgent");

// Pitanja kako ih ljudi stvarno pisu, sa ocekivanim odgovorom.
const expected = {
  sr: [
    ["koje visine jarbola imate", "visine"],
    ["koliko su visoki jarboli", "visine"],
    ["od cega su jarboli", "materijal"],
    ["od kog materijala su", "materijal"],
    ["sta dobijam uz jarbol", "komplet"],
    ["koliko traje montaza", "montaza"],
    ["imate li atest", "atest"],
    ["kakva je garancija", "atest"],
    ["mogu li dobiti crni jarbol", "boje"],
    ["kako se izradjuju zastave", "zastave"],
    ["sta je G nosac", "gnosac"],
    ["radite li banere i roll up", "ostalo"],
    ["gde se nalazite", "lokacija"],
    ["koje je radno vreme", "lokacija"],
    ["broj telefona", "kontakt"],
    ["koliko kosta jarbol", "cena"],
    ["cena jarbola od 8 metara", "cena"],
  ],
  en: [
    ["what heights do you offer", "heights"],
    ["how tall are the poles", "heights"],
    ["what are the poles made of", "material"],
    ["what comes with the pole", "kit"],
    ["how long does installation take", "install"],
    ["do you have a certificate", "cert"],
    ["what warranty do you give", "cert"],
    ["can i get a black pole", "colour"],
    ["how are flags printed", "flags"],
    ["what is the g bracket", "bracket"],
    ["do you make banners", "extras"],
    ["where are you located", "location"],
    ["opening hours", "location"],
    ["phone number", "contact"],
    ["how much does a pole cost", "price"],
  ],
};

for (const [locale, cases] of Object.entries(expected)) {
  const wrong = [];
  for (const [q, want] of cases) {
    const hit = faq.findAnswer(q, locale);
    const got = hit ? hit.id : "(bez odgovora)";
    if (got !== want) wrong.push(`"${q}" -> ${got}, ocekivano ${want}`);
  }
  if (wrong.length) bad(`${locale}: ${wrong.length}/${cases.length} promasaja\n        ${wrong.join("\n        ")}`);
  else ok(`${locale}: svih ${cases.length} pitanja pogadja tacan odgovor`);
}

for (const locale of ["sr", "en"]) {
  const s = faq.getSuggestions(locale);
  if (s.length !== 4) bad(`${locale}: agent nudi ${s.length} pocetnih pitanja, treba 4`);
  else ok(`${locale}: 4 pocetna predloga (${s.map((x) => x.id).join(", ")})`);
}

// ---------------------------------------------------------------- slike
if (process.argv.includes("--images")) {
  console.log("\nFotografije");
  for (const [name, base] of Object.entries(dict.photos)) {
    const url = `${base}?auto=format&fit=crop&w=200&q=40`;
    try {
      const res = await fetch(url, { method: "GET" });
      if (res.ok) ok(`${name} -> ${res.status}`);
      else bad(`${name} -> ${res.status} (${base})`);
    } catch (e) {
      bad(`${name} -> nedostupno: ${e.message}`);
    }
  }
}

console.log(failures ? `\n${failures} provera pala.\n` : "\nSve provere prosle.\n");
process.exit(failures ? 1 : 0);
