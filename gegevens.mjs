// Alles wat op de site staat. Pas hier aan, de rest volgt vanzelf.
// Diensten, prijzen, tijden en beoordeling: Fresha, 22 december 2026.
export const zaak = {
  naam: 'van Deelen',
  kapper: 'Geertjan',
  straat: 'Prinses Beatrixstraat 30',
  postcode: '6668 AK',
  plaats: 'Randwijk',
  provincie: 'Gelderland',
  insta: 'geertjanvandeelen',
  fresha: 'https://www.fresha.com/nl/a/van-deelen-randwijk-prinses-beatrixstraat-30-yjto1ncc',
  score: '5,0',
  beoordelingen: 42,
};

export const tijden = {
  Maandag: ['09:00', '21:00'],
  Dinsdag: null,
  Woensdag: null,
  Donderdag: ['09:00', '21:00'],
  Vrijdag: null,
  Zaterdag: ['10:30', '14:30'],
  Zondag: null,
};

export const diensten = [
  { naam: 'Knippen heer', duur: '30 minuten tot 1 uur', prijs: 24, vanaf: true },
  { naam: 'Knippen dame', duur: '30 minuten', prijs: 24 },
  { naam: 'Kinderen knippen t/m 12 jaar', duur: 'vanaf 20 minuten', prijs: 20.5, vanaf: true },
  { naam: 'Half hoofd highlights', duur: '1 uur 30 minuten', prijs: 55, vanaf: true },
  { naam: 'Knippen, highlights en toner', duur: '1 uur 45 minuten, tot 10 folies', prijs: 66.6 },
  { naam: 'Knippen, half hoofd highlights en toner', duur: '2 uur 30 minuten', prijs: 89.1, vanaf: true },
];

// foto: bestandsnaam in public/fotos. Zonder foto staat er een tekening.
export const werk = [
  { naam: 'Strakke fade', s: 'fade', h: '#181818', k: '#9c9c9c', b: '#0f0f0f' },
  { naam: 'Krullen', s: 'krul', h: '#1d1d1d', k: '#626262', b: '#c4c4c4' },
  { naam: 'Highlights', s: 'lang', h: '#7d7d7d', k: '#cdcdcd', b: '#fff', licht: true },
  { naam: 'Crop', s: 'crop', h: '#636363', k: '#cdcdcd', b: '#8a8a8a' },
  { naam: 'Halflang', s: 'lang', h: '#3d3d3d', k: '#b0b0b0', b: '#2b2b2b' },
  { naam: 'Taper', s: 'taper', h: '#111111', k: '#4d4d4d', b: '#dcdcdc' },
];
