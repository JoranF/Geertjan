# Site Van Deelen, kapper in Randwijk

- Teksten, prijzen, tijden en kapsels: `gegevens.mjs`
- Foto's: de lijst `fotos` in `gegevens.mjs`. Nu geladen vanaf zijn Fresha-pagina, liever eigen bestanden in `public/fotos`
- Bouwen: `node build.mjs`, daarna staat de site in `public`
- Online: Dokploy bouwt de `Dockerfile`. `SITE_URL` is het adres van de site, `INDEX=ja` maakt hem vindbaar in Google. Zet dat pas aan op het definitieve domein.
