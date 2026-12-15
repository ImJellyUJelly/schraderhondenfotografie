# Overstappen van Netlify naar GitHub Pages

## Eerst weten

- Deze repository is privé. GitHub Pages uit een private repository vereist
  GitHub Pro (persoonlijk account) of een passend organisatieabonnement. GitHub
  Free ondersteunt Pages vanuit openbare repositories. Maak de repository niet
  openbaar als je de code privé wilt houden. De gepubliceerde website zelf is publiek.
- GitHub beperkt Pages als gratis hosting voor een online bedrijf of websites
  die vooral commerciële transacties faciliteren. Deze pagina biedt fotoshoots
  aan; bepaal vóór de overstap of dit gebruik bij de voorwaarden past. De code
  blijft ook bruikbaar op een andere statische host. Zie de officiële
  [gebruiksgrenzen](https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits).
- Netlify Forms werkt niet op GitHub Pages. Een formulierdienst of eigen backend
  blijft nodig voor rechtstreekse mailverzending zonder zichtbaar ontvangstadres.
  Zonder ingestelde koppeling is het formulier uitgeschakeld. Een mailto-link zou
  het adres wel aan bezoekers vrijgeven en voldoet daarom niet aan je eerdere wens.
- Laat Netlify online totdat GitHub Pages, het domein, HTTPS en het formulier
  gecontroleerd werken. Er wordt door deze code niets bij Netlify verwijderd.

## 1. Formulier instellen

1. Kies een dienst die statische HTML-formulieren ontvangt, bijvoorbeeld
   [Formspree](https://formspree.io/html/). Maak daar een formulier en bevestig het
   ontvangstadres in die dienst. Kies zelf een passend abonnement en controleer
   privacy, bewaartermijn en gebruikslimieten; er is geen account aangemaakt.
2. Kopieer de publieke formulier-URL, bijvoorbeeld `https://formspree.io/f/FORM_ID`.
   Een API-sleutel of je eigen mailadres hoort niet in die URL.
3. Open de GitHub-repository → Settings → Secrets and variables → Actions →
   Variables → New repository variable.
4. Naam: `CONTACT_FORM_URL`. Waarde: de volledige HTTPS-formulier-URL.
5. De twee zichtbare velden heten `email` en `message`; de verborgen spamval
   heet `_gotcha`. De dienst moet een normale HTML POST ondersteunen en zelf een
   bevestiging/foutpagina tonen. Stel de gewenste terugkeerpagina bij die dienst in.
6. Publiceer na een variabelewijziging opnieuw: de URL wordt tijdens het bouwen
   in de pagina opgenomen. Een lege waarde maakt de website wel bouwbaar, maar
   activeert het formulier niet.

## 2. GitHub Pages inschakelen

1. Push de wijzigingen naar `main` in
   [schraderhondenfotografie](https://github.com/ImJellyUJelly/schraderhondenfotografie).
2. Open Settings → Pages. Als Pages vanwege de private repository niet
   beschikbaar is, gebruik een ondersteund abonnement of beslis zelf of je de
   repository openbaar wilt maken. Deze wijziging gebeurt niet automatisch.
3. Kies bij Build and deployment → Source: **GitHub Actions**. Er staat al een
   workflow in `.github/workflows/pages.yml`; maak geen tweede aan.
   Een eerste automatische run kan mislukken zolang Pages nog niet geactiveerd
   is; start de workflow na deze instellingen opnieuw zoals hieronder beschreven.
4. Vul bij Custom domain **schraderfotografie.nl** in en sla op vóór je DNS omzet.
   Dit is het primaire domein uit de huidige broncode. `www` verwijst via GitHub
   door naar dit domein zodra beide DNS-records kloppen. De publieke map bevat
   ook een CNAME-bestand voor dit domein; bij Actions is de Pages-instelling leidend.
5. Verifieer bij voorkeur het domein via je persoonlijke GitHub Settings → Pages
   voordat je DNS omschakelt. GitHub geeft hiervoor een eigen TXT-record; neem
   exact de door GitHub getoonde naam en waarde over en laat dit record staan.
6. Open Actions → Publish GitHub Pages → Run workflow → main → Run workflow.
   Wacht tot zowel `build` als `deploy` groen zijn. Als de omgeving goedkeuring
   vraagt, controleer en keur de publicatie daar goed.

De workflow gebruikt Node.js 22, `npm ci`, tests, de statische build en typecontrole.
Er zijn geen losse hostingcredentials nodig; GitHub verstrekt een tijdelijk token.

## 3. DNS bij je domeinprovider aanpassen

Gebruik deze records. `@` betekent bij sommige providers de volledige domeinnaam.
Maak vier losse A-records voor hetzelfde hoofddomein:

| Naam | Type | Waarde |
| --- | --- | --- |
| `schraderfotografie.nl` / `@` | A | `185.199.108.153` |
| `schraderfotografie.nl` / `@` | A | `185.199.109.153` |
| `schraderfotografie.nl` / `@` | A | `185.199.110.153` |
| `schraderfotografie.nl` / `@` | A | `185.199.111.153` |
| `www.schraderfotografie.nl` / `www` | CNAME | `imjellyujelly.github.io` |

- Vervang de Netlify-A-waarde `75.2.60.5` en eventuele oude hosting-A-records.
- Vervang de CNAME naar `schraderhondenfotografie.netlify.app` door de waarde hierboven.
  Zet er geen https, repositorynaam of pad achter.
- Verwijder oude AAAA-records voor het hoofddomein/www die naar de vorige host
  wijzen. IPv6 is optioneel; als je het wilt gebruiken, voeg uitsluitend de vier
  actuele GitHub Pages-IPv6-adressen uit de officiële documentatie toe.
- Het oude wildcardrecord `*.schraderfotografie.nl` is niet nodig voor deze site.
  Verwijder het als er geen andere toepassing van afhankelijk is; GitHub raadt
  wildcardrecords voor Pages af wegens mogelijke overname van subdomeinen.
- Laat bestaande mailrecords (MX, SPF/TXT, DKIM en DMARC) en het nieuwe
  GitHub-verificatie-TXT-record staan. Verander niet de nameservers: dat is voor
  deze overstap niet nodig. TTL 14400 mag blijven; caches kunnen vier uur aanhouden.

Controleer Settings → Pages tot de DNS-controle slaagt en activeer **Enforce HTTPS**
wanneer dat beschikbaar is. DNS en het certificaat kunnen tot 24 uur nodig hebben.
Deel je website pas als HTTPS zonder waarschuwingen werkt.

## 4. Controleren vóór uitschakelen Netlify

- Open https://schraderfotografie.nl in een privévenster zonder Netlify/GitHub-login.
- Controleer ook https://www.schraderfotografie.nl en de doorverwijzing naar het hoofddomein.
- Bekijk beide foto's, carousel, kop, mobiele lay-out en de aanvraagknop.
- Verstuur een echte formulieraanvraag. Controleer ontvangst en beantwoorden,
  niet alleen een succesmelding van de formulierdienst.
- Open `/robots.txt` en `/sitemap.xml`. Die moeten het hoofddomein noemen en
  indexering toestaan. De paginabron moet dezelfde canonical tonen.
- Dien de sitemap in bij Google Search Console; het domein blijft hetzelfde.

## 5. Netlify laten stoppen met hosten

1. Exporteer eerst eventuele aanvragen die je bij Netlify Forms wilt bewaren.
   Die verhuizen niet mee naar GitHub of de nieuwe formulierdienst.
2. Controleer dat je DNS nu uitsluitend naar GitHub Pages wijst en dat de
   website en het formulier werken terwijl je niet bij Netlify bent ingelogd.
3. Open bij Netlify de app `schraderhondenfotografie` → **Manage**. Onderaan
   staat **Disable, move, or delete** → **Disable schraderhondenfotografie** →
   **Disable**. Hiermee haal je ook het oude `.netlify.app`-adres offline en kun
   je de app later herstellen. Alleen DNS aanpassen stopt dat oude adres niet.
4. Stop daarnaast automatische builds of ontkoppel de GitHub-repository in de
   Netlify-build-/repository-instellingen, zodat nieuwe pushes daar geen builds
   meer starten. In de klassieke interface: Project configuration → Developer
   settings → Continuous deployment → Build settings → Configure → Build status:
   Stopped builds. Zoek in de nieuwe Manage-interface op “build” als de benamingen
   afwijken. Verwijder eventuele Netlify-webhooks alleen als ze uitsluitend
   voor deze app bedoeld zijn.
5. Verwijder het eigen domein uit de oude Netlify-app zodra de overstap stabiel is.
   Dat verwijdert geen registratie bij je domeinprovider.
6. Je kunt later de Netlify-app definitief verwijderen als je geen herstel of
   opgeslagen aanvragen meer nodig hebt. Dat is niet nodig om hosting te stoppen.
   Verwijder niet je hele Netlify-account: daar staat ook een ander project op.

Als GitHub Pages niet werkt, kun je vóór uitschakeling DNS terugzetten naar de
oude Netlify-records. Houd daarom een kopie van je huidige DNS-instellingen bij.

## Officiële bronnen

- [GitHub Pages: Actions-workflows](https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages)
- [Eigen domein en DNS](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site)
- [Domein verifiëren](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/verifying-your-custom-domain-for-github-pages)
- [HTTPS](https://docs.github.com/en/pages/getting-started-with-github-pages/securing-your-github-pages-site-with-https)
- [Gebruiksgrenzen en commerciële hosting](https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits)

- [Netlify uitschakelen](https://docs.netlify.com/manage/projects/disable-project/)
- [Netlify-builds stoppen](https://docs.netlify.com/build/configure-builds/stop-or-activate-builds/)
