// Alles wat op de site staat. Pas hier aan, de rest volgt vanzelf.
// Diensten, prijzen, tijden en beoordeling: Fresha, 22 december 2026.
export const zaak = {
  naam: 'Van Deelen',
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
  { naam: 'Strakke fade', s: 'fade', h: '#1d1613', k: '#c98f6b', b: '#0a55b8' },
  { naam: 'Krullen', s: 'krul', h: '#2a1811', k: '#8a5636', b: '#cf1b26' },
  { naam: 'Highlights', s: 'lang', h: '#a8743a', k: '#efc4a5', b: '#fff', licht: true },
  { naam: 'Crop', s: 'crop', h: '#8a5a2c', k: '#efc4a5', b: '#5db4ee' },
  { naam: 'Halflang', s: 'lang', h: '#5b3420', k: '#dba47f', b: '#0b1b33' },
  { naam: 'Taper', s: 'taper', h: '#14100f', k: '#6f432b', b: '#8fd0fb' },
];
