
"use client";

import Link from "next/link";
import "./shop-details.css";

const shopImage =
  "https://assets.architecturaldigest.in/photos/68f22f248150f0c7a6ed39d1/3%3A2/w_1647%2Ch_1098%2Cc_limit/Showroom.jpg";

const products = [
  {
    id: "PK-001",
    name: "Traditional Kani Pashmina Shawl",
    category: "Kani Weaving",
    price: 12500,
    image:
      "https://www.phamb.com/cdn/shop/files/9616_2.jpg?v=1764411767&width=1946",
    origin: "Kanihama, Budgam, Kashmir",
    material: "Fine Pashmina wool",
    technique: "Traditional Kani weaving",
    time: "Approximately 8 months (demo)",
    madeDate: "October 2026 (demo)",
    artisan: "Aamir Ahmad",
    artisanRole: "Traditional Kani weaver",
    artisanExperience: "18 years (demo)",
    artisanStory:
      "A demonstration profile representing the skilled Kashmiri artisans who preserve traditional handloom weaving techniques.",
    description:
      "A traditional Kani-inspired shawl featuring intricate patterns and the heritage of Kashmiri handloom craftsmanship.",
    stages: [
      "Selection and preparation of fine Pashmina fibre",
      "Spinning and preparation of yarn",
      "Pattern planning and traditional Kani weaving",
      "Finishing and quality inspection",
    ],
  },
  {
    id: "PK-002",
    name: "Sozni Embroidered Pashmina Shawl",
    category: "Sozni Embroidery",
    price: 9800,
    image:
      "https://i.pinimg.com/originals/bc/b7/a4/bcb7a48e025fbe8fbbfa4c382dd072dd.jpg",
    origin: "Srinagar, Kashmir",
    material: "Pashmina wool and fine embroidery thread",
    technique: "Traditional Sozni embroidery",
    time: "Approximately 5 months (demo)",
    madeDate: "September 2026 (demo)",
    artisan: "Zoya Rashid",
    artisanRole: "Sozni embroidery artisan",
    artisanExperience: "12 years (demo)",
    artisanStory:
      "A fictional demonstration artisan profile celebrating the detailed needlework and patience involved in Kashmiri Sozni embroidery.",
    description:
      "A delicate embroidered shawl inspired by the floral patterns and fine needlework of Kashmiri Sozni craft.",
    stages: [
      "Preparation of the shawl fabric",
      "Selection and transfer of embroidery design",
      "Detailed hand embroidery using fine needles",
      "Finishing and quality inspection",
    ],
  },
];

export default function KashmirPashminaHouse() {
  return (
    <main className="shop-details-page">
      {/* SHOP HERO */}

      <section
        className="shop-details-hero"
        style={{
          backgroundImage: `
            linear-gradient(
              rgba(20, 35, 25, 0.48),
              rgba(20, 35, 25, 0.58)
            ),
            url("${shopImage}")
          `,
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
        }}
      >
        <div
          className="shop-details-hero-content"
          data-aos="fade-up"
        >
          <span>DISCOVER THE ART OF KASHMIR</span>

          <h1>Kashmir Pashmina House</h1>

          <p>
            A demonstration showcase celebrating the timeless
            beauty of Kashmiri Pashmina craftsmanship.
          </p>

          <div className="shop-hero-meta">
            <span>⌖ Srinagar, Kashmir</span>
            <span>✦ Pashmina Specialist</span>
          </div>
        </div>
      </section>

      {/* SHOP INFORMATION */}

      <section className="shop-about-section">
        <div
          className="shop-about-text"
          data-aos="fade-right"
        >
          <span className="section-eyebrow">
            OUR CRAFT. OUR HERITAGE.
          </span>

          <h2>A Story Woven Through Generations</h2>

          <p>
            Kashmir Pashmina House is a fictional demonstration
            shop created to showcase how local handicraft businesses
            can present their products, artisans and craft heritage
            through Pehchaan-e-Kashmir.
          </p>

          <p>
            Explore traditional weaving and embroidery, discover
            the people behind each craft and learn about the journey
            of a handmade product.
          </p>

          <div className="shop-about-tags">
            <span>Handloom</span>
            <span>Pashmina</span>
            <span>Kashmiri Heritage</span>
          </div>
        </div>

        <div
          className="shop-about-image"
          data-aos="fade-left"
          data-aos-delay="150"
        >
          <img
            src="https://kashmirbloom.com/wp-content/uploads/2025/10/kani-vs-pashmina-vs-jacquard.webp"
            alt="Elegant Kashmiri Pashmina textile collection"
            onError={(e) => {
              e.currentTarget.style.display = "none";
            }}
          />
        </div>
      </section>

      {/* SHOP DETAILS */}

      <section className="shop-information">
        {[
          {
            label: "LOCATION",
            value: "Srinagar, Jammu and Kashmir",
          },
          {
            label: "SPECIALITY",
            value: "Pashmina and Sozni",
          },
          {
            label: "PRICE RANGE",
            value: "₹9,800 – ₹12,500",
          },
          {
            label: "LISTING STATUS",
            value: "Demonstration shop",
          },
        ].map((item, index) => (
          <div
            className="shop-information-card"
            key={item.label}
            data-aos="fade-up"
            data-aos-delay={index * 100}
          >
            <span>{item.label}</span>
            <strong>{item.value}</strong>
          </div>
        ))}
      </section>

      {/* PRODUCTS */}

      <section className="shop-products-section">
        <div
          className="shop-products-heading"
          data-aos="fade-up"
        >
          <span className="section-eyebrow">
            HANDCRAFTED WITH CARE
          </span>

          <h2>Explore Our Collection</h2>

          <p>
            Discover two featured products and explore their
            digital craft passports.
          </p>
        </div>

        <div className="shop-featured-products">
          {products.map((product, index) => (
            <article
              className="featured-product-card"
              key={product.id}
              data-aos="fade-up"
              data-aos-delay={index * 150}
            >
              <div className="featured-product-image">
                <img
                  src={product.image}
                  alt={product.name}
                  onError={(e) => {
                    e.currentTarget.style.display = "none";
                  }}
                />

                <span>{product.category}</span>
              </div>

              <div className="featured-product-info">
                <span className="product-code">{product.id}</span>

                <h3>{product.name}</h3>

                <p>{product.description}</p>

                <div className="featured-product-bottom">
                  <strong>
                    ₹{product.price.toLocaleString("en-IN")}
                  </strong>

                  <Link
                    href={`/products/${product.id}`}
                    className="passport-button"
                  >
                    View Digital Passport <span>↗</span>
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* CRAFT PROMISE */}

      <section
        className="shop-story-banner"
        data-aos="zoom-in"
      >
        <span>MORE THAN A PRODUCT</span>

        <h2>
          Every Craft Has a Journey. Every Artisan Has a Story.
        </h2>

        <p>
          Pehchaan-e-Kashmir brings the origin, craftsmanship
          and people behind traditional handicrafts closer to you.
        </p>
      </section>

      <div
        className="shop-details-back"
        data-aos="fade-up"
      >
        <Link href="/shops">← Back to Nearby Shops</Link>
      </div>
    </main>
  );
}
