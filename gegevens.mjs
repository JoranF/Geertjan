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

// Foto's komen van zijn eigen Fresha-pagina en worden daar geladen, in de volgorde van `fotos`.
// Een eigen foto: zet hem in public/fotos en vul hier '/fotos/naam.jpg' in.
// Laadt een foto niet, dan blijft de tekening uit `werk` staan.
export const fotos = [
  { alt: 'Herenkapsel', src: 'https://images.fresha.com/locations/location-profile-images/2614511/5384331/b8b25fdf-ed9b-40fe-8134-2782eeffb5e0-VanDeelen-NL-Gelderland-Randwijk-Fresha.jpg?class=venue-gallery-large&f_width=1920&f_quality=75' },
  { alt: 'Golvend kapsel', src: 'https://images.fresha.com/locations/location-profile-images/2614511/5384333/e966dd04-893c-43d4-a0c0-e95a39a05920-VanDeelen-NL-Gelderland-Randwijk-Fresha.jpg?class=venue-gallery-small&f_width=1920&f_quality=75' },
  { alt: 'Werk', src: 'https://images.fresha.com/locations/location-profile-images/2614511/5384332/8764c651-3931-4c76-8d7d-be20d6e60cfd-VanDeelen-NL-Gelderland-Randwijk-Fresha.jpg?class=venue-gallery-small&f_width=1920&f_quality=75' },
  { alt: 'Werk', src: 'https://images.fresha.com/professional-profiles/profile/5866065/044db7dd-285c-4782-baa4-75de73782977.jpeg?class=square512&dpr=1&keyId=jAiIM9eJuff1x3CF&signature=rzMuwUaemmig04eDuFdB0u8gRm0&f_width=1920&f_quality=75' },
  { alt: 'Werk', src: 'https://images.fresha.com/professional-profiles/profile/5866065/d43ea6a8-fffe-4340-b686-1f7cbe905ba1.jpeg?class=square512&dpr=1&keyId=jAiIM9eJuff1x3CF&signature=YzA1QvFwcHAoC1Bx6DmRwIxxYeo&f_width=1920&f_quality=75' },
  { alt: 'Werk', src: 'https://images.fresha.com/professional-profiles/profile/5866065/267275b5-5cdb-4944-a671-21af7e297d25.jpeg?class=square512&dpr=1&keyId=jAiIM9eJuff1x3CF&signature=cYGBosLsmx2IFnxJYelfO5VMll0&f_width=1920&f_quality=75' },
];

export const werk = [
  { naam: 'Strakke fade', s: 'fade', h: '#181818', k: '#9c9c9c', b: '#0f0f0f' },
  { naam: 'Krullen', s: 'krul', h: '#1d1d1d', k: '#626262', b: '#c4c4c4' },
  { naam: 'Highlights', s: 'lang', h: '#7d7d7d', k: '#cdcdcd', b: '#fff', licht: true },
  { naam: 'Crop', s: 'crop', h: '#636363', k: '#cdcdcd', b: '#8a8a8a' },
  { naam: 'Halflang', s: 'lang', h: '#3d3d3d', k: '#b0b0b0', b: '#2b2b2b' },
  { naam: 'Taper', s: 'taper', h: '#111111', k: '#4d4d4d', b: '#dcdcdc' },
];
