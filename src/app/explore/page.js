
import Link from 'next/link';
import './explore.css';

const exploreOptions = [
  {
    number: '01',
    title: 'Explore Handicrafts',
    description:
      'Discover the beauty of Kashmiri craftsmanship. Browse traditional products, explore different crafts and learn the stories behind them.',
    detail: 'Pashmina · Papier-mâché · Carpets · Walnut Wood',
    link: '/products',
    button: 'Discover Handicrafts',
    icon: '✧',
    className: 'handicrafts',
  },
  {
    number: '02',
    title: 'Discover Nearby Shops',
    description:
      'Find local handicraft shops around you. Meet the people behind the craft and discover where these beautiful creations come from.',
    detail: 'Local shops · Artisan stories · Shop locations',
    link: '/shops',
    button: 'Find Nearby Shops',
    icon: '⌖',
    className: 'nearby',
  },
  {
    number: '03',
    title: 'Find Crafts Within Your Budget',
    description:
      'Looking for something special? Set your budget and discover beautiful Kashmiri handicrafts that fit your price range.',
    detail: 'Browse by price · Compare products · Find your craft',
    link: '/products',
    button: 'Explore by Budget',
    icon: '₹',
    className: 'budget',
  },
];

export default function ExplorePage() {
  return (
    <main className="explore-page">

      {/* HERO SECTION */}
      <section className="explore-hero">
        <div className="explore-hero-overlay"></div>

        <div className="explore-hero-content">
          <span
            className="explore-eyebrow"
            data-aos="fade-up"
            data-aos-delay="200"
          >
            THE ART, THE PEOPLE, THE HERITAGE
          </span>

          <h1 data-aos="fade-up" data-aos-delay="400">
            Explore the Soul
            <br />
            of <span>Kashmir</span>
          </h1>

          <p data-aos="fade-up" data-aos-delay="600">
            Every craft has a story. Every creation has a maker.
            Discover the traditions, people and places that make
            Kashmiri handicrafts extraordinary.
          </p>

          <a
            href="#explore-options"
            className="explore-hero-button"
            data-aos="fade-up"
            data-aos-delay="800"
          >
            Begin Exploring <span>→</span>
          </a>
        </div>
      </section>

      {/* INTRODUCTION */}
      <section
        className="explore-intro"
        id="explore-options"
        data-aos="fade-up"
      >
        <span className="explore-section-label">
          YOUR JOURNEY STARTS HERE
        </span>

        <h2>Discover Kashmir, Your Way</h2>

        <p>
          Whether you are searching for a timeless craft, a local shop
          or something within your budget, there is something waiting
          for you to discover.
        </p>
      </section>

      {/* EXPLORE OPTIONS */}
      <section className="explore-options">
        {exploreOptions.map((option, index) => (
          <article
            className={`explore-card ${option.className}`}
            key={option.number}
            data-aos="fade-up"
            data-aos-delay={index * 180}
          >
            <div className="explore-card-top">
              <span className="explore-number">
                {option.number}
              </span>

              <span className="explore-icon">
                {option.icon}
              </span>
            </div>

            <div className="explore-card-content">
              <h3>{option.title}</h3>

              <p>{option.description}</p>

              <span className="explore-detail">
                {option.detail}
              </span>

              <Link
                href={option.link}
                className="explore-card-button"
              >
                {option.button} <span>→</span>
              </Link>
            </div>
          </article>
        ))}
      </section>

      {/* CLOSING SECTION */}
      <section className="explore-quote">
        <span data-aos="zoom-in">✧</span>

        <h2 data-aos="fade-up" data-aos-delay="150">
          More Than a Craft.
          <br />
          <em>A Story Worth Discovering.</em>
        </h2>

        <p data-aos="fade-up" data-aos-delay="300">
          Preserving the hands, heritage and heart of Kashmir.
        </p>
      </section>

    </main>
  );
}
