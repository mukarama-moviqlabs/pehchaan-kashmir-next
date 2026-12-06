
"use client";

import { useState } from "react";
import Link from "next/link";
import "./products.css";

const products = [
  {
    id: 1,
    name: "Traditional Kashmiri Pashmina Shawl",
    category: "Pashmina",
    price: 4500,
    image:
      "https://i.pinimg.com/originals/bc/b7/a4/bcb7a48e025fbe8fbbfa4c382dd072dd.jpg",
  },
  {
    id: 2,
    name: "Hand-Painted Papier-mâché Box",
    category: "Papier-mâché",
    price: 1200,
    image:
      "https://www.memeraki.com/cdn/shop/products/Paper-Mache-Box-by-Riyaz-1186_1024x.png?v=1726339163",
  },
  {
    id: 3,
    name: "Kashmiri Handwoven Silk Carpet",
    category: "Carpets",
    price: 8500,
    image:
      "https://www.zomorrodi-teppiche.de/cdn/shop/products/20726_ds.jpg?v=1636548590&width=2402",
  },
  {
    id: 4,
    name: "Walnut Wood Carved Serving Tray",
    category: "Walnut Wood",
    price: 2500,
    image:
      "https://commons.wikimedia.org/wiki/Special:FilePath/Kmrwalnut.jpg",
  },
  {
    id: 5,
    name: "Traditional Kashmiri Copper Samovar",
    category: "Copperware",
    price: 3200,
    image:
      "https://www.kashmirorigin.com/cdn/shop/files/KO50120420front.jpg?v=1726680105",
  },
  {
    id: 6,
    name: "Kashmiri Crewel Embroidered Cushion",
    category: "Embroidery",
    price: 1800,
    image:
      "https://www.gyawun.com/wp-content/uploads/2024/01/kashmiri-crewel-cushion-covers-handmade-29.jpg",
  },
  {
    id: 7,
    name: "Traditional Kani Pashmina Shawl",
    category: "Pashmina",
    price: 6500,
    image:
      "https://www.phamb.com/cdn/shop/files/9616_2.jpg?v=1764411767&width=1946",
  },
];

const categories = [
  "All",
  "Pashmina",
  "Papier-mâché",
  "Carpets",
  "Walnut Wood",
  "Copperware",
  "Embroidery",
];

export default function ProductsPage() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [search, setSearch] = useState("");

  const filteredProducts = products.filter((product) => {
    const matchesCategory =
      selectedCategory === "All" ||
      product.category === selectedCategory;

    const matchesSearch =
      product.name.toLowerCase().includes(search.toLowerCase()) ||
      product.category.toLowerCase().includes(search.toLowerCase());

    return matchesCategory && matchesSearch;
  });

  return (
    <main className="products-page">
      {/* HERO SECTION */}
      <section className="products-hero">
        <div
          className="products-hero-content"
          data-aos="fade-up"
        >
          <span>THE BEAUTY OF KASHMIRI CRAFTSMANSHIP</span>

          <h1>Discover Timeless Handicrafts</h1>

          <p>
            Explore the artistry, culture and traditions behind
            the beautiful handicrafts of Kashmir.
          </p>
        </div>
      </section>

      {/* PRODUCTS SECTION */}
      <section className="products-content">
        <div
          className="products-heading"
          data-aos="fade-up"
        >
          <span>MADE WITH HERITAGE</span>

          <h2>Explore Our Handicrafts</h2>

          <p>
            Every craft carries a story. Discover the art of Kashmir.
          </p>
        </div>

        {/* SEARCH BAR */}
        <div
          className="products-search"
          data-aos="fade-up"
          data-aos-delay="100"
        >
          <input
            type="text"
            placeholder="Search for handicrafts..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        {/* CATEGORY FILTERS */}
        <div
          className="products-filters"
          data-aos="fade-up"
          data-aos-delay="150"
        >
          {categories.map((category) => (
            <button
              key={category}
              className={
                selectedCategory === category ? "active" : ""
              }
              onClick={() => setSelectedCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>

        {/* PRODUCT GRID */}
        <div className="products-grid">
          {filteredProducts.length > 0 ? (
            filteredProducts.map((product, index) => (
              <div
                className="product-card"
                key={product.id}
                data-aos="fade-up"
                data-aos-delay={(index % 3) * 100}
              >
                <div className="product-image">
                  <img
                    src={product.image}
                    alt={product.name}
                    loading="lazy"
                  />

                  <span>{product.category}</span>
                </div>

                <div className="product-info">
                  <h3>{product.name}</h3>

                  <p className="product-price">
                    ₹{product.price.toLocaleString("en-IN")}
                  </p>

                  <p className="demo-label">
                    Sample product · Demonstration only
                  </p>
                </div>
              </div>
            ))
          ) : (
            <p className="no-products">
              No handicrafts found. Try another search.
            </p>
          )}
        </div>

        {/* BACK TO EXPLORE */}
        <div
          className="products-back"
          data-aos="fade-up"
        >
          <Link href="/explore">
            ← Back to Explore
          </Link>
        </div>
      </section>
    </main>
  );
}
