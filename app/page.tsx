import Image from "next/image";
import PhotoSlideshow from "./PhotoSlideshow";

const starts = [
  ["01", "Berätta om produktionen", "Vad ska hända på scen, och vad behöver ni hjälp med?"],
  ["02", "Stäm av förutsättningarna", "Vi pratar om scenen, lokalen och vad produktionen behöver."],
  ["03", "Hitta rätt upplägg", "Vi planerar nästa steg tillsammans."],
];

export default function Home() {
  return (
    <div className="site-shell">
      <header className="site-header">
        <nav className="navigation" aria-label="Huvudmeny">
          <a className="brand" href="#" aria-label="Sannaudio, startsida">
            <Image
              src="/logo.png"
              alt=""
              width={1374}
              height={504}
              priority
              className="brand-logo"
            />
          </a>
          <div className="nav-links">
            <a href="#om-sannaudio">Om Sannaudio</a>
            <a href="#sa-borjar-vi">Så jobbar jag</a>
            <a className="nav-contact" href="#kontakt">
              Kontakt <span aria-hidden="true">↗</span>
            </a>
          </div>
        </nav>
      </header>

      <main>
        <section className="hero" aria-labelledby="hero-title">
          <div className="hero-copy">
            <p className="eyebrow"><span className="eyebrow-dot" /> Ljudtekniker · Stockholm · Sverige</p>
            <h1 id="hero-title">
              Sanna
              <br />
              <span>Nordlander.</span>
            </h1>
            <p className="hero-intro">
              Jag är frilansande ljudtekniker för scen med över 20 års
              erfarenhet. Mitt mål är att ljudet ska stödja det som händer på
              scen och ge publiken en tydlig och levande upplevelse.
            </p>
          </div>

          <PhotoSlideshow />

          <a className="scroll-cue" href="#om-sannaudio">
            <span className="scroll-line" />
            Scrolla för att upptäcka
          </a>
        </section>

        <section className="intro-section" id="om-sannaudio" aria-labelledby="intro-title">
          <div className="section-marker">
            <span>01</span>
            <span className="marker-line" />
            <span>OM SANNAUDIO</span>
          </div>
          <div className="intro-content">
            <p className="eyebrow">Tekniken i bakgrunden.</p>
            <h2 id="intro-title">
              Scenen
              <br />
              <span>i fokus.</span>
            </h2>
            <div className="intro-columns">
              <p className="intro-lead">
                Ljudet ska bära stunden – inte stå i vägen för den.
              </p>
              <p className="body-copy">
                Jag heter Sanna Nordlander och har arbetat med liveljud för
                scen i över 20 år. För mig börjar ett bra ljudarbete med att
                förstå produktionen: vad som ska hända på scen, vad publiken
                behöver höra och vilka förutsättningar lokalen ger. Sedan får
                tekniken stötta uttrycket, så att artisterna kan fokusera på
                sitt framförande och publiken på upplevelsen.
              </p>
            </div>
          </div>
          <figure className="portrait-card">
            <div className="portrait-image">
              <Image
                src="/images/portfolio/DSCF1753.jpeg"
                alt="Sanna Nordlander, liveljudtekniker för scen"
                width={854}
                height={1280}
                sizes="(max-width: 720px) 90vw, (max-width: 1050px) 340px, 24vw"
              />
            </div>
            <figcaption>Sanna Nordlander <span>· Ljudtekniker</span></figcaption>
          </figure>
        </section>

        <section className="process-section" id="sa-borjar-vi" aria-labelledby="process-title">
          <div className="process-heading">
            <div className="section-marker section-marker-light">
              <span>02</span>
              <span className="marker-line" />
              <span>SÅ JOBBAR JAG</span>
            </div>
            <div>
              <p className="eyebrow">Scen, lokal och behov – vi planerar ljudet därefter.</p>
              <h2 id="process-title">
                Har du något
                <br />
                <span>på gång?</span>
              </h2>
            </div>
          </div>
          <div className="steps">
            {starts.map(([number, title, description]) => (
              <article className="step-card" key={number}>
                <span className="step-number">{number}</span>
                <h3>{title}</h3>
                <p>{description}</p>
                <span className="step-arrow" aria-hidden="true">↗</span>
              </article>
            ))}
          </div>
        </section>

        <section className="contact-section" id="kontakt" aria-labelledby="contact-title">
          <div className="contact-copy">
            <div className="section-marker">
              <span>03</span>
              <span className="marker-line" />
              <span>KONTAKT</span>
            </div>
            <p className="eyebrow">Låt oss höras.</p>
            <h2 id="contact-title">
              Börja med
              <br />
              <span>ett hej.</span>
            </h2>
            <p className="contact-intro">
              Berätta kort om din produktion och vad du behöver hjälp med.
            </p>
          </div>
          <div className="contact-card">
            <span className="contact-card-label">KONTAKTA SANNA</span>
            <a className="contact-email" href="mailto:sanna@sannaudio.se">
              sanna@sannaudio.se
              <span aria-hidden="true">↗</span>
            </a>
            <a className="contact-phone" href="tel:+46706796853">
              +46 (0)70 679 68 53
            </a>
            <span className="contact-location">
              <span className="location-dot" />
              Stockholm, Sverige
            </span>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <a href="#" className="footer-brand">SANNAUDIO</a>
        <span>© {new Date().getFullYear()} Sannaudio AB</span>
      </footer>
    </div>
  );
}
