
import Link from 'next/link';
import './home.css';

const crafts = [
  {
    number: '01',
    name: 'Pashmina',
    subtitle: 'The softness of the Himalayas',
    description:
      'Woven with patience and skill, each Pashmina carries the warmth of Kashmir.',
    image:
      'https://media.assettype.com/homegrown/2022-11/a5417e62-c817-4483-b7ff-cbc397c8f3b1/Untitled_design__98_.png?ar=40%3A21&auto=format%2Ccompress&enlarge=true&mode=crop&ogImage=true&overlay=false&overlay_position=bottom&overlay_width=100&w=1200',
  },
  {
    number: '02',
    name: 'Papier-mâché',
    subtitle: 'Art in every brushstroke',
    description:
      'Delicate patterns and vibrant colours transform simple forms into treasured art.',
    image: 'https://www.lokpriya.com/images/karigari-hero.jpg',
  },
  {
    number: '03',
    name: 'Walnut Wood',
    subtitle: 'Nature shaped by hand',
    description:
      'Intricate floral patterns are carved into walnut wood by generations of artisans.',
    image:
      'https://www.sahapedia.org/sites/default/files/12-A-polisher-%28roshangaar%29-at-work.jpg',
  },
];

export default function Home() {
  return (
    <main className="home-page">

      {/* Navigation */}
      <header className="home-navbar" data-aos="fade-down">
        <Link href="/" className="home-logo">
          <span className="logo-mark">P</span>

          <span className="logo-copy">
            <span
              className="logo-urdu"
              lang="ur"
              dir="rtl"
              style={{
                fontFamily: '"Noto Nastaliq Urdu", "Noto Naskh Arabic", serif',
                fontSize: '21px',
                lineHeight: 1.6,
                color: '#b28a50',
                direction: 'rtl',
              }}
            >
              پہچانِ کشمیر
            </span>

            <strong>PEHCHAAN-E-KASHMIR</strong>
            <small>THE ART OF KASHMIR</small>
          </span>
        </Link>

        <nav className="home-nav-links">
          <Link href="/">Home</Link>
          <a href="#heritage">Our Heritage</a>
          <a href="/explore">Explore Crafts</a>
          <a href="#artisans">Artisans</a>
        </nav>

        <div className="home-auth">
          <Link href="/login" className="home-login">
            Login
          </Link>

          <Link href="/register" className="home-register">
            Join as a Shopkeeper <span>↗</span>
          </Link>
        </div>
      </header>

      {/* Hero Section */}
      <section className="home-hero">
        <div className="hero-image" data-aos="zoom-out" data-aos-duration="1400">
          <img
            src="/Handicrafts-of-Kashmir.jpg"
            alt="Traditional Kashmiri handicrafts"
          />
        </div>

        <div className="hero-overlay" />

        <div className="hero-content">
          <span className="hero-eyebrow" data-aos="fade-up" data-aos-delay="200">
            <span /> PRESERVING THE SOUL OF KASHMIR
          </span>

          <h1 data-aos="fade-up" data-aos-delay="400">
            Every Craft
            <br />
            Holds a <em>Story.</em>
          </h1>

          <p data-aos="fade-up" data-aos-delay="600">
            Beyond every pattern lies a tradition. Beyond every creation,
            an artisan. Discover the timeless handicrafts and extraordinary
            stories of Kashmir.
          </p>

          <div className="hero-actions" data-aos="fade-up" data-aos-delay="800">
            <a href="#crafts" className="hero-primary">
              Explore the Crafts <span>↗</span>
            </a>

            <a href="#heritage" className="hero-secondary">
              Discover our heritage
            </a>
          </div>
        </div>

        <div className="hero-caption" data-aos="fade-up" data-aos-delay="1000">
          <span>THE LIVING HERITAGE OF KASHMIR</span>
          <span>34°05' N &nbsp;·&nbsp; KASHMIR VALLEY</span>
        </div>

        <div className="hero-side-note">
          CRAFTED THROUGH GENERATIONS
        </div>
      </section>

      {/* Intro Strip */}
      <section className="home-intro-strip" data-aos="fade-up">
        <span>ROOTED IN TRADITION</span>
        <span className="intro-star">✳</span>
        <span>MADE BY HAND</span>
        <span className="intro-star">✳</span>
        <span>KEPT ALIVE BY ARTISANS</span>
      </section>

      {/* Heritage Section */}
      <section className="home-heritage" id="heritage">
        <div className="heritage-image-wrap" data-aos="fade-right">
          <img
            src="https://www.sahapedia.org/sites/default/files/12-A-polisher-%28roshangaar%29-at-work.jpg"
            alt="Kashmiri walnut wood craftsmanship"
          />

          <div className="heritage-image-label">
            <span>01 / THE ART OF DETAIL</span>
            <strong>Made with patience.</strong>
          </div>
        </div>

        <div className="heritage-copy" data-aos="fade-left" data-aos-delay="200">
          <span className="home-section-label">
            A LEGACY IN EVERY DETAIL
          </span>

          <h2>
            More than a product.
            <br />
            <em>A piece of Kashmir.</em>
          </h2>

          <p>
            For generations, Kashmiri artisans have transformed threads,
            wood, paper and colour into extraordinary works of art. Their
            hands preserve techniques, their creations carry memories, and
            their stories deserve to be seen.
          </p>

          <a href="#artisans" className="text-link">
            Meet the people behind the craft <span>↗</span>
          </a>

          <div className="heritage-signature">
            <span>پہچانِ کشمیر</span>
            <small>PEHCHAAN-E-KASHMIR</small>
          </div>
        </div>
      </section>

      {/* Crafts Section */}
      <section className="home-crafts" id="crafts">
        <div className="crafts-heading" data-aos="fade-up">
          <div>
            <span className="home-section-label">
              DISCOVER THE ARTISTRY
            </span>

            <h2>Crafted in Kashmir.</h2>

            <p>
              Traditions shaped by the hands of master artisans.
            </p>
          </div>

          <span className="crafts-decoration">✳</span>
        </div>

        <div className="home-craft-grid">
          {crafts.map((craft, index) => (
            <article
              className="home-craft-card"
              key={craft.number}
              data-aos="fade-up"
              data-aos-delay={index * 180}
            >
              <div className="craft-image">
                <img
                  src={craft.image}
                  alt={craft.name}
                  loading="lazy"
                />

                <span className="craft-number">
                  {craft.number}
                </span>
              </div>

              <div className="craft-info">
                <span className="craft-subtitle">
                  {craft.subtitle}
                </span>

                <h3>{craft.name}</h3>

                <p>{craft.description}</p>

                <a href="#heritage">
                  Discover craft <span>↗</span>
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Artisan Section */}
      <section className="home-artisans" id="artisans">
        <div className="artisan-photo" data-aos="fade-right">
          <img
            src="https://kashmirishawlindustries.com/kashmir-heritage-4.png"
            alt="Traditional Kashmiri carpet weaving"
            loading="lazy"
          />
        </div>

        <div className="artisan-copy" data-aos="fade-left" data-aos-delay="200">
          <span className="home-section-label">
            BEHIND EVERY CREATION
          </span>

          <h2>
            The hands that
            <br />
            <em>keep tradition alive.</em>
          </h2>

          <p>
            A craft is more than the object it creates. It is the knowledge
            passed from one generation to another, the hours of dedication,
            and the people who keep these traditions alive.
          </p>

          <a href="#about" className="artisan-link">
            The story continues <span>↗</span>
          </a>
        </div>
      </section>

      {/* QR Discovery Section */}
      <section className="home-discover">
        <div className="discover-copy" data-aos="fade-right">
          <span className="home-section-label">
            A NEW WAY TO DISCOVER
          </span>

          <h2>
            Scan the craft.
            <br />
            <em>Discover its story.</em>
          </h2>

          <p>
            Every registered product can carry its own digital story.
            Scan its QR code to explore product details, discover the
            artisan behind it and learn about the shop it comes from.
          </p>

          <Link href="/register" className="discover-button">
            Join our community <span>↗</span>
          </Link>
        </div>

        <div className="discover-visual" data-aos="zoom-in" data-aos-delay="250">
          <div className="discover-frame">
            <span className="discover-topline">
              PEHCHAAN-E-KASHMIR
            </span>

            <div className="qr-art">
              <div className="qr-corner qr-one" />
              <div className="qr-corner qr-two" />
              <div className="qr-corner qr-three" />
              <div className="qr-center">P</div>
            </div>

            <span className="discover-scan">
              A STORY IN EVERY SCAN
            </span>
          </div>

          <span className="discover-flower">✳</span>
        </div>
      </section>

      {/* Join Section */}
      <section className="home-join" id="about">
        <span className="home-section-label" data-aos="fade-up">
          BE PART OF THE STORY
        </span>

        <h2 data-aos="fade-up" data-aos-delay="150">
          Help keep the art
          <br />
          of Kashmir <em>alive.</em>
        </h2>

        <p data-aos="fade-up" data-aos-delay="300">
          Discover local craftsmanship, support artisans and help
          traditional Kashmiri art reach the world.
        </p>

        <div className="join-actions" data-aos="fade-up" data-aos-delay="450">
          <Link href="/register" className="join-primary">
            Register your shop <span>↗</span>
          </Link>

          <Link href="/login" className="join-secondary">
            Already a member? Login
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="home-footer" data-aos="fade-up">
        <div className="footer-main">
          <div className="footer-brand">
            <Link href="/" className="footer-logo">
              PEHCHAAN-E-KASHMIR
            </Link>

            <p>Recognize the Real. Trust the Original.</p>

            <span>Preserving Kashmir's craftsmanship.</span>
          </div>

          <div className="footer-links">
            <div>
              <strong>EXPLORE</strong>
              <a href="#heritage">Our Heritage</a>
              <a href="#crafts">Explore Crafts</a>
              <a href="#artisans">Our Artisans</a>
            </div>

            <div>
              <strong>YOUR ACCOUNT</strong>
              <Link href="/login">Shopkeeper Login</Link>
              <Link href="/register">Register Your Shop</Link>
              <Link href="/admin">Admin Portal ↗</Link>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© 2026 PEHCHAAN-E-KASHMIR</span>
          <span>MADE WITH LOVE FOR KASHMIR</span>
        </div>
      </footer>

    </main>
  );
}
