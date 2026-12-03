import { Aperture, PawPrint, Sun, Leaf } from "lucide-react";
import ContactForm from "./contact-form";
import { photos } from "../lib/photos";
import { siteConfig } from "../lib/site-config";

function Photo({ index, hero = false }: { index: number; hero?: boolean }) {
  const photo = photos[index];
  return <div className={`photo-space ${hero ? "hero-photo" : `gallery-photo photo-${index}`}`}>
    {photo.src ? <img src={photo.src} alt={photo.alt} width={hero ? 1400 : 900} height={hero ? 1600 : 1100} loading={hero ? "eager" : "lazy"} fetchPriority={hero ? "high" : "auto"} /> : <>
      <div className="placeholder-art" aria-hidden="true"><div className="sun-disc" /><div className="hill hill-back" /><div className="hill hill-front" /><PawPrint className="placeholder-paw" strokeWidth={0.8} /></div>
      <div className="photo-placeholder"><Aperture size={28} strokeWidth={1} /><span>{hero ? "Ruimte voor jouw favoriete foto" : "Jouw foto komt hier"}</span><small>{hero ? "Een eerste blik op de sfeer" : "Eigen werk · binnenkort"}</small></div>
    </>}
    {hero && <span className="photo-tag">Buiten. Samen. Helemaal zichzelf.</span>}
  </div>;
}

export const dynamic = "force-dynamic";

export default function Home() {
  const config = siteConfig();
  const structuredData = { "@context": "https://schema.org", "@graph": [
    { "@type": "Organization", "@id": "#business", name: "Schräder Fotografie", email: "jelleschrader@gmail.com", areaServed: { "@type": "Place", name: "Regio Eindhoven" } },
    { "@type": "Service", name: "Hondenfotografie in regio Eindhoven", serviceType: "Dierenfotografie en hondenfotoshoots", provider: { "@id": "#business" }, areaServed: { "@type": "Place", name: "Regio Eindhoven" } }
  ] };
  return <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }} />
    <a className="skip-link" href="#inhoud">Ga naar inhoud</a>
    <header className="header"><a className="brand" href="#" aria-label="Schräder Fotografie, begin van de pagina"><Aperture strokeWidth={1.2} /><span>schräder<small>FOTOGRAFIE</small></span></a><nav aria-label="Hoofdnavigatie"><a href="#portfolio">Mijn werk</a><a href="#fotoshoot">De fotoshoot</a><a className="nav-contact" href="#contact">Even kennismaken</a></nav></header>
    <main id="inhoud">
      <section className="hero section-wrap" aria-labelledby="hero-title">
        <div className="hero-copy"><p className="eyebrow"><span />Voor de liefste eigenwijsjes</p><h1 id="hero-title">Hondenfotografie<br />in regio <em>Eindhoven.</em></h1><p className="hero-description">Die trouwe blik. Dat scheve koppie. Precies zoals jouw hond is, vastgelegd om te bewaren.</p><a className="button" href="#contact">Vraag een fotoshoot aan</a><div className="hero-footnote"><PawPrint size={19} strokeWidth={1.5} /><span>Voor honden en andere geliefde dieren</span></div></div>
        <div className="hero-visual"><Photo index={0} hero /><span className="hand-note">Jouw maatje, op z’n mooist.</span></div>
      </section>
      <div className="word-strip" aria-hidden="true"><span>Een natte neus</span><span className="strip-star">✳</span><span>Een eigen karakter</span><span className="strip-star">✳</span><span>Een blijvende herinnering</span></div>
      <section className="portfolio section-wrap" id="portfolio" aria-labelledby="portfolio-title"><div className="section-heading"><div><p className="eyebrow">Een blik door mijn lens</p><h2 id="portfolio-title">Kleine momenten.<br /><em>Groot gevoel.</em></h2></div><p>Een selectie van mijn dierenfotografie.<br />Binnenkort gevuld met eigen werk.</p></div><div className="gallery"><Photo index={1} /><Photo index={2} /><Photo index={3} /></div></section>
      <section className="shoot-section" id="fotoshoot" aria-labelledby="shoot-title"><div className="shoot-inner section-wrap"><div className="shoot-intro"><p className="eyebrow">De fotoshoot</p><h2 id="shoot-title">Alle ruimte om<br /><em>zichzelf te zijn.</em></h2><p>Een fotoshoot voor jouw hond of ander huisdier in regio Eindhoven. Vertel me wie jouw maatje is en wat je voor ogen hebt. Samen stemmen we de locatie, datum en prijs af.</p><a className="text-link" href="#contact">Vertel me over jouw dier</a></div><div className="shoot-details"><article><Sun strokeWidth={1.2} /><div><h3>Een plek die bij jullie past</h3><p>We bespreken waar jouw dier zich prettig voelt.</p></div></article><article><PawPrint strokeWidth={1.2} /><div><h3>Jouw dier als middelpunt</h3><p>Speels, nieuwsgierig of juist een beetje verlegen.</p></div></article><article><Leaf strokeWidth={1.2} /><div><h3>Samen afstemmen</h3><p>Je wensen, de mogelijkheden en de prijs bespreken we vooraf.</p></div></article></div></div></section>
      <section className="contact section-wrap" id="contact" aria-labelledby="contact-title"><div className="contact-copy"><p className="eyebrow">Laten we kennismaken</p><h2 id="contact-title">Een mooie foto<br />begint met <em>hallo.</em></h2><p>Een fotoshoot aanvragen of eerst iets vragen? Laat een berichtje achter. Ik mail je terug.</p><a className="email-link" href="mailto:jelleschrader@gmail.com">jelleschrader@gmail.com</a><span className="location">Schräder Fotografie · Regio Eindhoven</span></div><ContactForm ready={config.mailReady} /></section>
    </main>
    <footer className="footer"><a className="footer-brand" href="#">schräder <span>fotografie</span></a><p>Dierenfotografie met aandacht voor karakter.</p><span>© {new Date().getFullYear()} Schräder Fotografie</span></footer>
  </>;
}
