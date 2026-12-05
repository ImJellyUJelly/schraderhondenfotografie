import { PawPrint, Sun, Leaf } from "lucide-react";
import ContactForm from "./contact-form";
import { heroPhotos } from "../lib/photos";
import HeroSlideshow from "../components/hero-slideshow";
import { siteConfig } from "../lib/site-config";

export const dynamic = "force-dynamic";

export default function Home() {
  const config = siteConfig();
  const structuredData = { "@context": "https://schema.org", "@graph": [
    { "@type": "Organization", "@id": "#business", name: "Schräder Fotografie", areaServed: { "@type": "Place", name: "Regio Eindhoven" } },
    { "@type": "Service", name: "Hondenfotografie in regio Eindhoven", serviceType: "Fotoshoots voor honden en puppy’s", provider: { "@id": "#business" }, areaServed: { "@type": "Place", name: "Regio Eindhoven" } }
  ] };
  return <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }} />
    <a className="skip-link" href="#inhoud">Ga naar inhoud</a>
    <header className="header"><a className="brand" href="#" aria-label="Schräder Fotografie, begin van de pagina"><span>Schräder<small>FOTOGRAFIE</small></span></a><nav aria-label="Hoofdnavigatie"><a href="#mijn-werk">Mijn werk</a><a href="#fotoshoot">De fotoshoot</a><a className="nav-contact" href="#contact">Even kennismaken</a></nav></header>
    <main id="inhoud">
      <section className="hero section-wrap" aria-labelledby="hero-title">
        <div className="hero-copy"><p className="eyebrow"><span />Voor de liefste eigenwijsjes</p><h1 id="hero-title">Jouw beste vriend<br /><em>voor altijd.</em></h1><p className="hero-description">Die trouwe blik. Dat scheve koppie. Precies zoals jouw hond is.</p><a className="button" href="#contact">Vraag een fotoshoot aan</a><div className="hero-footnote"><PawPrint size={19} strokeWidth={1.5} /><span>Voor honden en puppy’s</span></div></div>
        <div className="hero-visual" id="mijn-werk"><HeroSlideshow photos={heroPhotos} /><span className="hand-note">Jouw maatje, op z’n mooist.</span></div>
      </section>
      <div className="word-strip" aria-hidden="true"><span>Een natte neus</span><span className="strip-star">✳</span><span>Een eigen karakter</span><span className="strip-star">✳</span><span>Een blijvende herinnering</span></div>
      <section className="shoot-section" id="fotoshoot" aria-labelledby="shoot-title"><div className="shoot-inner section-wrap"><div className="shoot-intro"><p className="eyebrow">De fotoshoot</p><h2 id="shoot-title">Alle ruimte om<br /><em>zichzelf te zijn.</em></h2><p>Een fotoshoot voor jouw hond of puppy in regio Eindhoven. Vertel me wie jouw maatje is en wat je voor ogen hebt. Samen stemmen we de locatie, datum en prijs af.</p><a className="text-link" href="#contact">Vertel me over jouw hond</a></div><div className="shoot-details"><article><Sun strokeWidth={1.2} /><div><h3>Een plek die bij jullie past</h3><p>We bespreken waar jouw hond zich prettig voelt.</p></div></article><article><PawPrint strokeWidth={1.2} /><div><h3>Jouw hond als middelpunt</h3><p>Speels, nieuwsgierig of juist een beetje verlegen.</p></div></article><article><Leaf strokeWidth={1.2} /><div><h3>Samen afstemmen</h3><p>Je wensen, de mogelijkheden en de prijs bespreken we vooraf.</p></div></article></div></div></section>
      <section className="contact section-wrap" id="contact" aria-labelledby="contact-title"><div className="contact-copy"><p className="eyebrow">Laten we kennismaken</p><h2 id="contact-title">Een mooie foto<br />begint met <em>hallo.</em></h2><p>Laat een berichtje achter. Ik mail je terug.</p><span className="location">Schräder Fotografie · Regio Eindhoven</span></div><ContactForm ready={config.mailReady} /></section>
    </main>
    <footer className="footer"><a className="footer-brand" href="#" aria-label="Schräder Fotografie, begin van de pagina"><span>Schräder<small>FOTOGRAFIE</small></span></a><p>Hondenfotografie met aandacht voor karakter.</p><span>© {new Date().getFullYear()} Schräder Fotografie</span></footer>
  </>;
}
