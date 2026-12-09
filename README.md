# Schräder Fotografie

Nederlandstalige fotografiepagina voor honden en puppy’s in regio Eindhoven.
Gebouwd met React en Next.js voor Netlify, zonder eigen database. De oorspronkelijke Sites/Vinext-preview blijft beschikbaar.

## Lokaal

- `npm run dev:netlify` start Next.js lokaal. Netlify Forms verwerkt alleen berichten op Netlify.
- `npm run build:netlify` bouwt de Netlify-versie; `npm run start:netlify` start die lokaal.
- `npm test` en `npm run typecheck` controleren de code.
- `npm run dev` start de oorspronkelijke Sites-preview.
- `node --test tests/contact.test.mjs` controleert de mailafhandeling met een gesimuleerde mailprovider.
- `npx tsc --noEmit` controleert types.
- `npm run build` bouwt de Worker en clientassets.

## Foto’s toevoegen

Plaats eigen foto’s in `public/photos/` en vul `lib/photos.ts` in:

`heroPhotos` bevat de twee foto’s van Baloe voor de openingscarousel. Een derde
foto kan later worden toegevoegd. Het brede openingsvak heeft op desktop verhouding 16:9 en op mobiel 4:5.
Gebruik liggende foto’s en controleer de uitsnede; `position` stelt het focuspunt in. De eerdere galerij met drie fotovakken is verwijderd.

Voeg feitelijke alt-teksten toe die beschrijven wat op de foto staat. Lever WebP/AVIF
in passende resoluties. De openingsfoto’s vullen het vak met `object-fit: cover`;
controleer na toevoegen dat het koppie goed in beeld blijft. Alle vakken hebben
subtiel afgeronde hoeken (12 px). Gebruik alleen eigen foto’s met de benodigde publicatierechten.

De openingsfoto wisselt iedere vijf seconden met een overvloeiing van 600 ms.
Er zijn geen zichtbare bedieningsknoppen of fotopuntjes. Aanwijzen en een verborgen
browsertab pauzeren de timer. Bij minder-bewegingvoorkeur blijft het eerste beeld
staan. Lege en onbereikbare beelden worden overgeslagen: zonder beelden verschijnt
het fotovak, met één beeld blijft de carousel stil. De hoofdkop staat linksboven op de foto, met afstand tot de randen en zonder
achtergrondvlak. Witte letters met een tekstschaduw houden de kop leesbaar; de aanvraagknop staat eronder.

## Publiceren via Netlify

Importeer de private GitHub-repository in Netlify via **Add new project → Import an existing project → GitHub**.
Selecteer branch `main`; de projectroot bevat `netlify.toml`. Laat Netlify de
buildopdracht `npm run build:netlify`, publicatiemap `.next` en Node.js 22 gebruiken.
De automatische Next.js-adapter verzorgt de serverfuncties. Publiceer niet de oude
Cloudflare-map `dist`. Nieuwe pushes naar `main` worden na koppeling automatisch gedeployed.

Voeg bij Domain management `schraderfotografie.nl` toe als primair domein,
plus `www.schraderfotografie.nl`. Neem de DNS-records over die Netlify voor deze site
opgeeft en wacht tot HTTPS is uitgegeven. Netlify stuurt www automatisch door naar het
primaire domein; voeg in `netlify.toml` geen eigen domeinredirect toe, want die
veroorzaakt een redirect-lus.
`netlify.toml` activeert indexering uitsluitend voor productie; branch- en PR-previews blijven noindex.
Controleer na koppeling `/robots.txt`, `/sitemap.xml` en de canonical op het echte domein.

## Netlify Forms activeren

De Netlify-build gebruikt ingebouwde Netlify Forms. Schakel formulierdetectie in
bij Forms en deploy opnieuw als Netlify daarom vraagt. `public/__forms.html`
registreert de velden; het zichtbare formulier verstuurt daarheen met een POST.
Er zijn twee zichtbare velden en een verborgen spamval. Er is geen aparte maildienst nodig.

Voeg onder Forms → Submission notifications een e-mailmelding toe naar
`jelleschrader@gmail.com` en bevestig het adres als Netlify dat vraagt. Het adres
staat niet in de publieke pagina. De melding komt van Netlify; het veld `email`
zorgt dat beantwoorden naar de bezoeker gaat. Aanvragen worden ook bij Netlify
bewaard. Controleer voor livegang een echte aanvraag, ontvangst en beantwoorden.
Formuliergebruik valt onder de limieten van het gekozen Netlify-abonnement.

## Optionele bestaande mailkoppeling

Met `CONTACT_MODE=email` blijft de oorspronkelijke backend beschikbaar.

Het formulier heeft twee zichtbare velden en stuurt JSON naar `POST /api/contact`.
De backend controleert invoer en stuurt via de HTTPS-API van Resend naar
`jelleschrader@gmail.com`. Het klantadres staat in `reply_to`; de afzender blijft
het geverifieerde bedrijfsadres. Aanvragen worden niet in een eigen database
bewaard en niet gelogd. Resend en de mailbox verwerken de berichten wel.

Stel via de native Sites-omgeving `RESEND_API_KEY` en `MAIL_FROM` in.
Verifieer hiervoor een eigen domein bij Resend. Zet echte sleutels nooit in broncode.
Het ontvangstadres staat uitsluitend in de backend en wordt niet getoond in de pagina, metadata of API-foutmeldingen.
De melding over niet-geactiveerde mail verdwijnt wanneer beide waarden zijn gezet.
Bij ontbrekende configuratie geeft de API status 503 en nooit een valse bevestiging.
Test daarna daadwerkelijke ontvangst én beantwoorden vanuit de inbox.

Spamremming: verborgen valveld, same-origin controle, beperkte berichtgrootte en
maximaal vijf pogingen per minuut per IP per Worker-isolate. Deze geheugenteller
is best effort: meerdere isolates delen geen teller. Bij merkbare spam is een
gedeelde limiet of aanvullende botcontrole nodig. Geen zichtbare captcha in v1.
Een storing tijdens verzending kan een onzekere uitkomst geven; controleer de
inbox voordat dezelfde aanvraag handmatig opnieuw wordt verzonden.

## SEO en publieke lancering

De preview is privé en heeft standaard `noindex, nofollow`; robots.txt blokkeert
crawlers en de sitemap is nog niet beschikbaar. De pagina heeft Nederlandse HTML,
een lokale titel en metabeschrijving, Open Graph en Organization/WebSite/WebPage/Service JSON-LD voor honden- en puppyfotografie.
De sitemap bevat ook beide foto-URL’s; sociale previews gebruiken een echte Baloe-foto.
Het ontvangstadres blijft buiten alle publieke metadata.
Zonder bevestigd bedrijfsadres claimen we geen LocalBusiness-rich-resultgegevens.

Voor publieke lancering:

1. Voeg eigen foto’s en bijbehorende alt-teksten toe.
2. Koppel het definitieve domein en maak de website publiek toegankelijk.
3. Activeer mail en controleer ontvangst en beantwoorden.
4. Stel `SITE_PUBLIC_URL=https://schraderfotografie.nl` in als definitieve HTTPS-origin.
   Deze moet gelijk zijn aan het primaire domein in Netlify; www wordt automatisch doorgestuurd.
5. Zet `SITE_INDEXABLE=true`; dit activeert indexeerbare metadata, canonical,
   robots.txt en de sitemap met één URL.
6. Controleer de publieke pagina in Google Search Console en dien `/sitemap.xml` in.

Geen analytics, trackers, betalingen of boekingsagenda toegevoegd. Lokale
vindbaarheid buiten de website kan later worden ondersteund met een Google
Bedrijfsprofiel met dezelfde naam en hetzelfde werkgebied. Zoekposities zijn niet
garant te stellen met alleen technische SEO.

## Handmatige acceptatie

Controleer op desktop en telefoon: geen horizontale scroll, leesbare koppen,
zichtbare focus, werkende sectielinks en twee zichtbare formuliervelden. Probeer
lege/ongeldige velden, een normale verzending en een netwerkfout. Controleer dat
bij fouten de tekst behouden blijft en tijdens verzending geen tweede klik wordt
verwerkt. Controleer na livegang dat robots/canonical/sitemap de publieke URL gebruiken.

## Werkwijze

Automatiseringsevaluatie: nieuwe agent niet nuttig; nieuwe skill niet nuttig.
Deze eenmalige hostingovergang rechtvaardigt geen nieuwe agent of skill.
Bij wijzigingen aan de website worden GitHub/Netlify en lokale build/type-/mailtests
gebruikt binnen deze projectmap; accountinstellingen vallen alleen binnen expliciet hostingwerk. Er worden geen terugkerende taken of automatische publicaties buiten
expliciet websitewerk ingesteld. De eigenaar beoordeelt het ontwerp, de selectie
van foto’s en de uiteindelijke publieke bedrijfsgegevens.


## SEO-controles

`node --test tests/seo.test.mjs` controleert de canonical-origin, de samenhang van
bedrijfs-, website-, pagina- en dienstgegevens en de sitemap met foto-URL’s.
De bestaande slogan blijft de enige H1; de fotoshootsectie noemt honden- en
puppyfotografie en Eindhoven. Alleen bevestigde bedrijfsgegevens worden opgenomen:
geen verzonnen adres, prijzen, openingstijden of recensies, en geen publiek mailadres.

De definitieve website wordt door de eigenaar via Netlify op
`https://schraderfotografie.nl/` geplaatst. Activeer daar indexering en controleer
de live canonical, robots.txt en sitemap. Verifieer het domein in Google Search
Console en dien `/sitemap.xml` in. De ChatGPT Sites-preview blijft privé en noindex.
De aparte Next.js-build en `netlify.toml` verzorgen de Netlify-runtime. De Sites-build blijft beschikbaar voor de private preview.
