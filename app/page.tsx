import Image from "next/image";
import ContactForm from "./components/ContactForm";
import ProductCatalog from "./components/ProductCatalog";
import SiteHeader from "./components/SiteHeader";

const team = [
  {
    name: "Dr. Pinto Okatch",
    role: "Managing Director & Founder",
    detail: "MSc Medical Microbiology · BSc MLS · DMLS · CMLS",
    image: "/team-founder.png",
    className: "team-photo-founder",
  },
  {
    name: "Mrs. Nelvin Khisa",
    role: "Chief Executive Officer",
    detail: "Senior Nursing Officer · Aga Khan University Hospital",
    image: "/team-ceo.jpg",
    className: "team-photo-ceo",
  },
  {
    name: "Dr. Moses Okoth",
    role: "Director of Finance",
    detail: "Finance & Administration",
    image: "/cfo-Dr Moses Okoth Director of Finance.jpg",
    className: "",
  },
  {
    name: "Mrs. Joyce Kamede",
    role: "Sales Manager",
    detail: "Customer Care & Sales",
    image: "/coo-Mrs Joyce Kamede Sales Manager.jpg",
    className: "",
  },
];

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main>
        <section className="hero" id="home">
          <div className="hero-backdrop" />
          <div className="hero-orb hero-orb-one" />
          <div className="hero-orb hero-orb-two" />
          <div className="container hero-layout">
            <div className="hero-copy">
              <span className="eyebrow eyebrow-light">
                <span className="eyebrow-dot" />
                Your trusted healthcare partner
              </span>
              <h1>
                Better care
                <br />
                starts with
                <br />
                <span>the right supply.</span>
              </h1>
              <p>
                Quality medical supplies and equipment, thoughtfully sourced
                for the people who care for us all.
              </p>
              <div className="hero-actions">
                <a className="button button-lime" href="#products">
                  Explore our products <span aria-hidden="true">↗</span>
                </a>
                <a className="button button-ghost" href="#about">
                  Get to know us
                </a>
              </div>
              <div className="hero-proof">
                <span className="proof-mark" aria-hidden="true">
                  ✓
                </span>
                <span>
                  A dependable partner for
                  <strong> healthier communities</strong>
                </span>
              </div>
            </div>
            <div className="hero-visual" aria-label="Medical care essentials">
              <div className="hero-image-frame">
                <Image
                  src="/hero-bg.jpg"
                  alt="A clinician holding a stethoscope"
                  fill
                  priority
                  sizes="(max-width: 760px) 90vw, 48vw"
                  className="hero-image"
                />
                <div className="hero-image-shade" />
                <span className="image-caption">
                  <span className="caption-pulse">✳</span>
                  Here for every heartbeat
                </span>
              </div>
              <div className="hero-float-card">
                <span className="float-icon" aria-hidden="true">
                  +
                </span>
                <span>
                  <strong>Care, delivered.</strong>
                  <small>Supplies you can count on</small>
                </span>
                <span className="float-arrow" aria-hidden="true">
                  ↗
                </span>
              </div>
              <span className="hero-sticker" aria-hidden="true">
                Care
                <br />
                comes
                <br />
                first
              </span>
            </div>
          </div>
          <a className="hero-scroll" href="#about">
            <span className="scroll-line" />
            Scroll to explore
          </a>
        </section>

        <section className="trust-strip" aria-label="What we stand for">
          <div className="container trust-inner">
            <p>Supporting better care with</p>
            <span><i>✳</i> Quality products</span>
            <span><i>✳</i> Dependable service</span>
            <span><i>✳</i> People-first care</span>
          </div>
        </section>

        <section className="section about-section" id="about">
          <div className="container about-layout">
            <div className="about-visual">
              <div className="about-image-wrap">
                <Image
                  src="/product1.jpg"
                  alt="Medical gloves ready for use in a clinical setting"
                  fill
                  sizes="(max-width: 760px) 90vw, 43vw"
                  className="about-image"
                />
              </div>
              <div className="about-note">
                <span className="note-symbol" aria-hidden="true">✳</span>
                <p>Good health is built on the little things.</p>
              </div>
              <span className="about-image-label">Made for people who care</span>
            </div>
            <div className="about-copy">
              <span className="eyebrow">A little about us</span>
              <h2>
                The right tools make
                <br />
                <span>care go further.</span>
              </h2>
              <p>
                At Skycyte Medical Limited, we believe every care team deserves
                access to dependable supplies. We bring together essential
                medical products and attentive service to help healthcare
                providers focus on what matters most: their patients.
              </p>
              <p>
                From everyday protection to essential diagnostic equipment, we
                are here to make sourcing simpler and more reliable.
              </p>
              <a className="text-link" href="#team">
                Meet the people behind Skycyte <span aria-hidden="true">→</span>
              </a>
              <div className="about-values">
                <div>
                  <strong>01</strong>
                  <span>People first</span>
                </div>
                <div>
                  <strong>02</strong>
                  <span>Quality always</span>
                </div>
                <div>
                  <strong>03</strong>
                  <span>Care in every detail</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="section products-section" id="products">
          <div className="container">
            <div className="section-heading products-heading">
              <div>
                <span className="eyebrow">Our product range</span>
                <h2>
                  Find what you
                  <br className="mobile-break" /> <span>need to care.</span>
                </h2>
              </div>
              <p>
                Explore dependable essentials for your clinic, practice, or
                care setting. Looking for something specific? We’re happy to
                help.
              </p>
            </div>
            <ProductCatalog />
          </div>
        </section>

        <section className="care-banner" aria-label="Our commitment">
          <div className="container care-banner-inner">
            <div className="care-banner-mark" aria-hidden="true">✳</div>
            <div>
              <span className="eyebrow eyebrow-light">Care is a team effort</span>
              <h2>Behind every great caregiver, there’s a team that cares.</h2>
            </div>
            <a className="button button-lime" href="#contact">
              Let’s work together <span aria-hidden="true">↗</span>
            </a>
          </div>
        </section>

        <section className="section team-section" id="team">
          <div className="container">
            <div className="section-heading team-heading">
              <div>
                <span className="eyebrow">The people behind the promise</span>
                <h2>
                  Meet your <span>care team.</span>
                </h2>
              </div>
              <p>
                A team built on healthcare experience, thoughtful service, and
                a shared belief in better care.
              </p>
            </div>
            <div className="team-grid">
              {team.map((member, index) => (
                <article className="team-card" key={member.name}>
                  <div className={`team-photo ${member.className}`}>
                    <Image
                      src={member.image}
                      alt={member.name}
                      fill
                      sizes="(max-width: 600px) 90vw, (max-width: 900px) 44vw, 23vw"
                      className="team-image"
                    />
                    <span className="team-index">0{index + 1}</span>
                  </div>
                  <div className="team-info">
                    <div>
                      <h3>{member.name}</h3>
                      <p className="team-role">{member.role}</p>
                    </div>
                    <p className="team-detail">{member.detail}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section contact-section" id="contact">
          <div className="container contact-layout">
            <div className="contact-copy">
              <span className="eyebrow eyebrow-light">We’re here to help</span>
              <h2>
                Let’s make
                <br />
                <span>care happen.</span>
              </h2>
              <p>
                Need a product, a quote, or simply want to talk? Tell us what
                you’re looking for and we’ll help you take the next step.
              </p>
              <div className="contact-promise">
                <span className="promise-icon" aria-hidden="true">↗</span>
                <span>
                  <strong>A real conversation,</strong>
                  <br />
                  with people who care.
                </span>
              </div>
            </div>
            <ContactForm />
          </div>
        </section>
      </main>
      <footer className="site-footer">
        <div className="container footer-main">
          <a className="footer-brand" href="#home" aria-label="Skycyte Medical home">
            <Image src="/skycyte-full.png" alt="Skycyte Medical Limited" width={142} height={91} />
          </a>
          <p>Quality medical supplies.<br />Care that goes further.</p>
          <nav className="footer-links" aria-label="Footer navigation">
            <a href="#about">About</a>
            <a href="#products">Products</a>
            <a href="#team">Our team</a>
            <a href="#contact">Contact</a>
          </nav>
          <a className="back-top" href="#home" aria-label="Back to top">↑</a>
        </div>
        <div className="container footer-bottom">
          <span>© 2026 Skycyte Medical Limited</span>
          <span>Thoughtful supplies for better care.</span>
        </div>
      </footer>
    </>
  );
}
