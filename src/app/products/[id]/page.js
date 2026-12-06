
"use client";

import { useParams } from "next/navigation";
import Link from "next/link";
import { QRCodeSVG } from "qrcode.react";
import "./../../shops/kashmir-pashmina-house/shop-details.css";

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

export default function ProductPassportPage() {
  const params = useParams();

  const product = products.find(
    (item) => item.id === params.id
  );

  const siteUrl = (
    process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"
  ).replace(/\/$/, "");

  if (!product) {
    return (
      <main className="shop-details-page">
        <div className="shop-details-back">
          <h2>Product not found</h2>
          <Link href="/shops/kashmir-pashmina-house">
            ← Back to Shop
          </Link>
        </div>
      </main>
    );
  }

  const productUrl = `${siteUrl}/products/${product.id}`;

  return (
    <main className="shop-details-page">
      <div className="passport-overlay">
        <div className="passport-modal">

          <div className="passport-top">
            <span>PEHCHAAN-E-KASHMIR</span>
            <span className="passport-id">{product.id}</span>
          </div>

          <div className="passport-image">
            <img src={product.image} alt={product.name} />
          </div>

          <div className="passport-content">

            <span className="passport-kicker">
              DIGITAL CRAFT PASSPORT
            </span>

            <h2>{product.name}</h2>

            <p className="passport-description">
              {product.description}
            </p>

            <div className="passport-price">
              <span>Demonstration price</span>
              <strong>
                ₹{product.price.toLocaleString("en-IN")}
              </strong>
            </div>

            <div className="passport-facts">
              <div>
                <span>Place of origin</span>
                <strong>{product.origin}</strong>
              </div>

              <div>
                <span>Material</span>
                <strong>{product.material}</strong>
              </div>

              <div>
                <span>Craft technique</span>
                <strong>{product.technique}</strong>
              </div>

              <div>
                <span>Estimated making time</span>
                <strong>{product.time}</strong>
              </div>

              <div>
                <span>Recorded creation date</span>
                <strong>{product.madeDate}</strong>
              </div>

              <div>
                <span>Craft category</span>
                <strong>{product.category}</strong>
              </div>
            </div>

            <div className="passport-section">
              <span className="section-eyebrow">
                THE HAND BEHIND THE CRAFT
              </span>

              <h3>Meet the Artisan</h3>

              <div className="artisan-profile">
                <div className="artisan-avatar">
                  {product.artisan.charAt(0)}
                </div>

                <div>
                  <h4>{product.artisan}</h4>
                  <p>{product.artisanRole}</p>
                  <p>
                    {product.artisanExperience} of experience (demo)
                  </p>
                </div>
              </div>

              <p className="artisan-story">
                {product.artisanStory}
              </p>
            </div>

            <div className="passport-section">
              <span className="section-eyebrow">
                FROM FIBRE TO FINISHED CRAFT
              </span>

              <h3>The Making Journey</h3>

              <div className="making-timeline">
                {product.stages.map((stage, index) => (
                  <div className="making-step" key={stage}>
                    <span className="step-number">
                      {index + 1}
                    </span>
                    <p>{stage}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="passport-section">
              <span className="section-eyebrow">
                BEHIND THE CRAFT
              </span>

              <h3>Watch the Making Process</h3>

              <div className="passport-video">
                <iframe
                  src="https://www.youtube.com/embed/pwRu1UQeGl4"
                  title="Pashmina making process in Kashmir"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                />
              </div>

              <p className="video-note">
                Illustrative craft-process video. It does not
                document the making of this demonstration product.
              </p>
            </div>

            {/* REAL DIGITAL PRODUCT QR CODE */}

            <div
              className="passport-section"
              style={{
                textAlign: "center",
                padding: "30px 15px",
                background: "#f8f5ed",
                borderRadius: "12px",
              }}
            >
              <span className="section-eyebrow">
                SCAN TO EXPLORE
              </span>

              <h3>Digital Product QR Code</h3>

              <p>
                Scan to discover the story behind this handicraft.
              </p>

              <div
                style={{
                  display: "inline-block",
                  padding: "15px",
                  background: "#ffffff",
                  borderRadius: "12px",
                  border: "1px solid #e5dfd0",
                  margin: "20px 0",
                }}
              >
                <QRCodeSVG
                  value={productUrl}
                  size={200}
                  level="H"
                  includeMargin={true}
                  bgColor="#ffffff"
                  fgColor="#000000"
                />
              </div>

              <p
                style={{
                  fontWeight: "600",
                  color: "#243b2d",
                }}
              >
                Product ID: {product.id}
              </p>

              <p className="video-note">
                Each product has a unique QR code. After deployment,
                scanning the code will open its digital passport
                directly on the Pehchaan-e-Kashmir website.
              </p>
            </div>

            <div className="passport-footer">
              <span>
                RECOGNIZE THE REAL. TRUST THE ORIGINAL.
              </span>

              <p>
                This is a demonstration passport. Product and
                artisan details are sample information, not
                verified records.
              </p>
            </div>

            <div className="shop-details-back">
              <Link href="/shops/kashmir-pashmina-house">
                ← Back to Pashmina Collection
              </Link>
            </div>

          </div>
        </div>
      </div>
    </main>
  );
}
