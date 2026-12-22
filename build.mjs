// Maakt public/index.html uit gegevens.mjs. Draaien: node build.mjs
import { writeFileSync } from 'node:fs';
import { zaak, tijden, diensten, werk, fotos } from './gegevens.mjs';
import { kop, tafel } from './tekening.mjs';

const esc = (t) => String(t).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
const euro = (n) => '€ ' + (Number.isInteger(n) ? n : n.toFixed(2).replace('.', ','));
const titel = `Kapper ${zaak.plaats} | ${zaak.naam} | Fades, knippen en kleuren`;
const tekst = `Kapper in ${zaak.plaats} voor heren, dames en kinderen. Strakke fades, knippen en highlights bij ${zaak.kapper}. Knippen vanaf € 20,50. Boek online via Fresha.`;
const insta = `https://www.instagram.com/${zaak.insta}/`;
const kaart = 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(`${zaak.naam}, ${zaak.straat}, ${zaak.postcode} ${zaak.plaats}`);
const dagen = { Maandag: 'Monday', Dinsdag: 'Tuesday', Woensdag: 'Wednesday', Donderdag: 'Thursday', Vrijdag: 'Friday', Zaterdag: 'Saturday', Zondag: 'Sunday' };
const boek = (label, wit) => `<a class="btn${wit ? ' wit' : ''}" href="${zaak.fresha}">${label}</a>`;

const schema = {
  '@context': 'https://schema.org',
  '@type': 'HairSalon',
  '@id': '__SITE_URL__/#zaak',
  name: zaak.naam,
  description: tekst,
  url: '__SITE_URL__/',
  image: '__SITE_URL__/deel.png',
  address: { '@type': 'PostalAddress', streetAddress: zaak.straat, postalCode: zaak.postcode, addressLocality: zaak.plaats, addressRegion: zaak.provincie, addressCountry: 'NL' },
  openingHoursSpecification: Object.entries(tijden).filter(([, t]) => t).map(([d, [opens, closes]]) => ({ '@type': 'OpeningHoursSpecification', dayOfWeek: dagen[d], opens, closes })),
  sameAs: [insta, zaak.fresha],
  potentialAction: { '@type': 'ReserveAction', target: zaak.fresha },
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    name: 'Diensten',
    itemListElement: diensten.map((d) => ({
      '@type': 'Offer',
      itemOffered: { '@type': 'Service', name: d.naam },
      priceSpecification: { '@type': 'PriceSpecification', priceCurrency: 'EUR', [d.vanaf ? 'minPrice' : 'price']: d.prijs },
    })),
  },
};

const tekening = (w) => `<svg viewBox="0 0 100 100" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Tekening: ${esc(w.naam)}"><path d="M-60-20h240v140H-60z" fill="${w.b}"/><circle cx="50" cy="46" r="41" fill="${w.b === '#fff' ? '#c9c9c9' : '#fff'}" opacity="${w.b === '#fff' ? 1 : 0.18}"/>${kop(w)}</svg><figcaption>${esc(w.naam)}</figcaption>`;
const foto = (f) => f ? `<img src="${esc(f.src)}" alt="${esc(f.alt)} van ${esc(zaak.kapper)} ${esc(zaak.naam)}, kapper in ${esc(zaak.plaats)}" loading="lazy" decoding="async" onload="this.parentNode.classList.add('echt')" onerror="this.remove()">` : '';

writeFileSync(new URL('./public/index.html', import.meta.url), `<!DOCTYPE html>
<html lang="nl">
<head>
<meta charset="utf-8">
<title>${esc(titel)}</title>
<meta name="description" content="${esc(tekst)}">
<meta name="viewport" content="width=device-width,initial-scale=1">
<link rel="canonical" href="__SITE_URL__/">
<meta property="og:type" content="website">
<meta property="og:locale" content="nl_NL">
<meta property="og:title" content="${esc(titel)}">
<meta property="og:description" content="${esc(tekst)}">
<meta property="og:url" content="__SITE_URL__/">
<meta property="og:image" content="__SITE_URL__/deel.png">
<meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#000000">
<link rel="icon" href="/icoon.svg" type="image/svg+xml">
<link rel="preload" href="/fonts/bowlby.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preconnect" href="https://images.fresha.com">
<link rel="stylesheet" href="/stijl.css">
<script type="application/ld+json">${JSON.stringify(schema).replace(/</g, '\\u003c')}</script>
</head>
<body>
<header><div class="in"><a class="naam" href="/">${esc(zaak.naam)}</a>
<nav aria-label="Hoofdmenu"><a href="#werk">Kapsels</a><a href="#diensten">Prijzen</a><a href="#kapper">De kapper</a><a href="#contact">Contact</a></nav>
${boek('Boek nu', true)}</div></header>
<main>
<div class="hero"><div class="in"><div class="t"><h1>Je kapper in ${esc(zaak.plaats)}</h1>
<p>Strakke fades, knippen en kleuren bij ${esc(zaak.kapper)}. Kies je dienst en prik online een tijd die jou uitkomt.</p>
<div class="rij">${boek('Boek op Fresha', true)}<a href="#diensten">Bekijk de prijzen</a></div></div>
${tafel()}</div></div>

<section class="werk" id="werk"><div class="in"><div class="kop"><h2>Van fade tot highlights</h2><p>Meer van zijn werk op Instagram: <a href="${insta}">@${esc(zaak.insta)}</a></p></div>
<div class="grid">${werk.map((w, i) => `<figure>${tekening(w)}${foto(fotos[i])}</figure>`).join('\n')}</div></div></section>

<section id="diensten"><div class="in twee"><div class="l"><h2>Diensten en prijzen</h2><p>Dit is een greep uit het aanbod. Op Fresha staan alle diensten en zie je meteen welke tijden vrij zijn.</p>${boek('Boek op Fresha')}</div>
<ul id="lijst">${diensten.map((d) => `<li><b>${esc(d.naam)}</b><span>${esc(d.duur)}</span><em>${d.vanaf ? 'vanaf ' : ''}${euro(d.prijs)}</em></li>`).join('\n')}</ul></div></section>

<section class="over" id="kapper"><div class="in"><div><h2>${esc(zaak.kapper)} knipt je</h2><p>${esc(zaak.kapper)} ${esc(zaak.naam)} is allround kapper met een eigen zaak in ${esc(zaak.plaats)}. Hij knipt heren, dames en kinderen, met de nadruk op strakke fades, knippen en kleuren.</p><p>Je krijgt je afspraak direct bevestigd, kinderen zijn welkom en je kunt er parkeren.</p></div>
<div class="score"><b>${zaak.score}</b>gemiddeld uit ${zaak.beoordelingen} beoordelingen op Fresha.<br><a href="${zaak.fresha}">Lees de beoordelingen</a></div></div></section>

<section class="boek" id="contact"><div class="in"><div><h2>Kom langs</h2><p>Boek je afspraak online. Kies op Fresha je dienst en een tijd die vrij is.</p>${boek('Boek op Fresha', true)}</div>
<div><h3>Openingstijden</h3><ul>${Object.entries(tijden).map(([d, t]) => `<li>${d}<span>${t ? t.join(' tot ') : 'gesloten'}</span></li>`).join('')}</ul></div>
<div><h3>Adres</h3><address>${esc(zaak.naam)}<br>${esc(zaak.straat)}<br>${esc(zaak.postcode)} ${esc(zaak.plaats)}</address><p><a href="${kaart}">Route op Google Maps</a></p></div></div></section>
</main>
<footer><div class="in"><span>${esc(zaak.kapper)} ${esc(zaak.naam)}, kapper in ${esc(zaak.plaats)}</span><a href="${insta}">Instagram</a></div></footer>
</body>
</html>
`);
