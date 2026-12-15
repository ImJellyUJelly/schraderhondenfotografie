# Schräder Fotografie

Een pagina voor honden- en puppyfotografie in Eindhoven en omgeving.
De GitHub Pages-versie is een statische Next.js-export met eigen foto's, fonts,
carousel en SEO. Er is geen server nodig. De bestaande Netlify-build blijft
beschikbaar tijdens de overstap, zodat de huidige website niet voortijdig uitvalt.

## Lokaal

- `npm ci`: installeer de vastgelegde dependencies (Node.js 22).
- `npm run dev:pages`: lokale Next.js-preview.
- `npm run build:pages`: maak en controleer de statische website in `out/`.
- `npm test`: controles voor SEO, configuratie en de oorspronkelijke mailhandler.
- `npm run typecheck`: TypeScript-controle.

De publieke GitHub Pages-build gebruikt `https://schraderfotografie.nl`.
`public/CNAME`, de workflow en de canonical gebruiken hetzelfde domein.
Deze build is voor het eigen domein, niet voor het pad
`imjellyujelly.github.io/schraderhondenfotografie/`. Koppel daarom het eigen domein
vóór publicatie. Er worden geen klantgegevens, mailadres of mailcredentials in de
statische uitvoer gezet. `scripts/verify-pages.mjs` controleert de uitvoer op
ontbrekende assets, het privé-ontvangstadres, canonical, sitemap en formulierdoel.

## Publiceren en overstappen

Volg [de overstapgids](docs/GITHUB-PAGES.md). De repository blijft privé;
wijzigingen aan de zichtbaarheid, het abonnement, DNS en de bestaande Netlify-app
worden niet automatisch uitgevoerd door de code of workflow.

Na inschakelen van GitHub Pages bouwt `.github/workflows/pages.yml` bij een push
naar `main` of handmatig starten in Actions. Alleen `out/` wordt gepubliceerd;
de broncode en historische serverbestanden gaan niet mee. De workflow krijgt
alleen leesrechten op de repository en publicatierechten voor Pages.

GitHub Pages biedt geen mailverzending. Voor een werkend formulier is een externe
formuliereindpunt nodig. Stel de publieke URL in als repositoryvariable
`CONTACT_FORM_URL` en start de workflow opnieuw. Een lege of ongeldige waarde
schakelt de verzendknop uit met een zichtbare melding. Er wordt nooit een
verzending gesimuleerd. De twee velden blijven e-mailadres en bericht; de gekozen
dienst verwerkt de POST en toont de bevestiging. Gebruik een dienst die `email`,
`message` en de verborgen spamval `_gotcha` ondersteunt, zoals Formspree.
De ontvanger stel je uitsluitend in bij die dienst. Configureer daar ook spamfiltering.

De Netlify-build (`npm run build:netlify`, `netlify.toml`) gebruikt tot uitschakeling
nog Netlify Forms. De ongebruikte Resend-API-route is verwijderd omdat GitHub Pages
geen API-routes uitvoert. De oude mailhandler blijft als niet-gepubliceerde broncode
beschikbaar voor eventuele toekomstige backendhosting.

## Foto's

Voeg WebP-bestanden toe aan `public/photos` en beschrijf ze in `lib/photos.ts`.
De twee foto's van Baloe wisselen elke vijf seconden. Verminderde-bewegingvoorkeur,
hover en een verborgen tab pauzeren de carousel. Controleer op mobiel en desktop
de uitsnede, de leesbaarheid van de witte slogan en de afgeronde hoeken.

## Werkwijze

Agent: niet nuttig. Skill: niet nuttig. Deze eenmalige migratie vraagt geen nieuwe
automatiseringslaag. Bij wijzigingen aan deze website gebruiken we de broncode,
Git, build en tests in deze projectmap; het doel is reproduceerbaar publiceren.
De Actions-workflow automatiseert alleen bouwen, controleren en publiceren bij
pushes naar main of een handmatige start. Account-, betaal-, DNS- en Netlify-
verwijderacties vallen daarbuiten. De eigenaar controleert ontwerp, bedrijfsgegevens,
formuliervangst en DNS vóór het uitschakelen van de oude website.
