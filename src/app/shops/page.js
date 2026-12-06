
"use client";

import { useState } from "react";
import Link from "next/link";
import "./shops.css";

const shops = [
  {
    id: 1,
    name: "Kashmir Pashmina House",
    location: "Nigeen Bagh, Hazratbal Road, Srinagar",
    distance: 1.2,
    // Approximate coordinates for the Nigeen Bagh address area.
    latitude: 34.1201,
    longitude: 74.8341,
    specialty: "Pashmina",
   
    minPrice: 2000,
    maxPrice: 8000,
    image:
      "https://assets.architecturaldigest.in/photos/68f22f248150f0c7a6ed39d1/3%3A2/w_1647%2Ch_1098%2Cc_limit/Showroom.jpg",
    href: "/shops/kashmir-pashmina-house",
    isReal: true,
    mapsUrl: "https://maps.app.goo.gl/ugJpHyMV2e8MLUdg9",
    directionsUrl:
      "https://www.google.com/maps/dir/?api=1&destination=Pashmkaar%2C+Nigeen+Bagh%2C+Hazratbal+Road%2C+Srinagar%2C+Jammu+and+Kashmir+190006",
  },
  {
    id: 2,
    name: "Kashmir Heritage Crafts",
    location: "Hazratbal, Srinagar",
    distance: 2.5,
    latitude: 34.1256,
    longitude: 74.88,
    specialty: "Papier-mâché",
    priceRange: "₹500 – ₹3,000",
    minPrice: 500,
    maxPrice: 3000,
    image: "https://kawoosaartsandcrafts.com/images/about/about.jpg",
  },
  {
    id: 3,
    name: "Walnut Wood Art Gallery",
    location: "Raj Bagh, Srinagar",
    distance: 3.1,
    latitude: 34.0645,
    longitude: 74.8375,
    specialty: "Walnut Wood Carving",
    priceRange: "₹1,000 – ₹6,000",
    minPrice: 1000,
    maxPrice: 6000,
    image:
      "https://koala.sh/api/image/v2-afn0l-2ns57.jpg?dream=&height=832&width=1216",
  },
  {
    id: 4,
    name: "Kashmir Copper Collection",
    location: "Srinagar",
    distance: 4.4,
    latitude: 34.067,
    longitude: 74.835,
    specialty: "Copperware",
    priceRange: "₹1,500 – ₹5,000",
    minPrice: 1500,
    maxPrice: 5000,
    image:
      "https://www.livemint.com/lm-img/img/2023/11/08/optimize/Covid_1682011885705_1699460441968_1699460450670.jpg",
  },
];

// Haversine formula: calculates straight-line distance in kilometres
function calculateDistance(lat1, lon1, lat2, lon2) {
  const earthRadius = 6371;
  const toRadians = (degrees) => (degrees * Math.PI) / 180;

  const dLat = toRadians(lat2 - lat1);
  const dLon = toRadians(lon2 - lon1);

  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRadians(lat1)) *
      Math.cos(toRadians(lat2)) *
      Math.sin(dLon / 2) ** 2;

  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));

  return earthRadius * c;
}

export default function ShopsPage() {
  const [search, setSearch] = useState("");
  const [budget, setBudget] = useState("all");
  const [sortBy, setSortBy] = useState("nearest");

  const [userLocation, setUserLocation] = useState(null);
  const [locationStatus, setLocationStatus] = useState("idle");
  const [locationError, setLocationError] = useState("");

  // Get visitor's current location
  const getUserLocation = () => {
    if (!navigator.geolocation) {
      setLocationError("Geolocation is not supported by your browser.");
      setLocationStatus("error");
      return;
    }

    setLocationStatus("loading");
    setLocationError("");

    navigator.geolocation.getCurrentPosition(
      (position) => {
        setUserLocation({
          latitude: position.coords.latitude,
          longitude: position.coords.longitude,
        });

        setLocationStatus("success");
      },
      (error) => {
        let message = "Unable to retrieve your location.";

        if (error.code === error.PERMISSION_DENIED) {
          message =
            "Location permission was denied. Please allow location access in your browser.";
        } else if (error.code === error.POSITION_UNAVAILABLE) {
          message = "Your current location is unavailable.";
        } else if (error.code === error.TIMEOUT) {
          message = "Location request timed out. Please try again.";
        }

        setLocationError(message);
        setLocationStatus("error");
      },
      {
        enableHighAccuracy: true,
        timeout: 15000,
        maximumAge: 0,
      }
    );
  };

  // Apply search and budget filters
  const filteredShops = shops
    .filter((shop) => {
      const matchesSearch =
        shop.name.toLowerCase().includes(search.toLowerCase()) ||
        shop.location.toLowerCase().includes(search.toLowerCase()) ||
        shop.specialty.toLowerCase().includes(search.toLowerCase());

      let matchesBudget = true;

      if (budget === "under1000") {
        matchesBudget = shop.minPrice <= 1000;
      } else if (budget === "1000to3000") {
        matchesBudget =
          shop.minPrice <= 3000 && shop.maxPrice >= 1000;
      } else if (budget === "3000to5000") {
        matchesBudget =
          shop.minPrice <= 5000 && shop.maxPrice >= 3000;
      } else if (budget === "above5000") {
        matchesBudget = shop.maxPrice >= 5000;
      }

      return matchesSearch && matchesBudget;
    })
    .map((shop) => ({
      ...shop,
      calculatedDistance: userLocation
        ? calculateDistance(
            userLocation.latitude,
            userLocation.longitude,
            shop.latitude,
            shop.longitude
          )
        : shop.distance,
    }))
    .sort((a, b) => {
      if (sortBy === "nearest") {
        return a.calculatedDistance - b.calculatedDistance;
      }

      if (sortBy === "name") {
        return a.name.localeCompare(b.name);
      }

      return 0;
    });

  return (
    <main className="shops-page">
      {/* HERO SECTION */}

      <section className="shops-hero">
        <div className="shops-hero-content" data-aos="fade-up">
          <span>DISCOVER LOCAL CRAFTSMANSHIP</span>

          <h1>Find Shops Near You</h1>

          <p>
            Discover authentic Kashmiri handicraft shops,
            explore their specialities and find crafts
            that match your budget.
          </p>

          <a href="#shop-list" className="shops-hero-button">
            Explore Shops
          </a>
        </div>
      </section>

      {/* SHOPS SECTION */}

      <section className="shops-content" id="shop-list">
        <div className="shops-heading" data-aos="fade-up">
          <span>LOCAL ART. LOCAL PEOPLE.</span>

          <h2>Discover Handicraft Shops</h2>

          <p>
            Explore local shops and discover the beauty
            of Kashmiri craftsmanship.
          </p>
        </div>

        {/* SEARCH */}

        <div className="shops-search" data-aos="fade-up">
          <input
            type="text"
            placeholder="Search by shop, location or craft..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        {/* FILTERS */}

        <div className="shops-filters" data-aos="fade-up">
          <div className="shops-filter-group">
            <label htmlFor="budget-filter">Your Budget</label>

            <select
              id="budget-filter"
              value={budget}
              onChange={(e) => setBudget(e.target.value)}
            >
              <option value="all">All Budgets</option>
              <option value="under1000">Under ₹1,000</option>
              <option value="1000to3000">₹1,000 – ₹3,000</option>
              <option value="3000to5000">₹3,000 – ₹5,000</option>
              <option value="above5000">Above ₹5,000</option>
            </select>
          </div>

          <div className="shops-filter-group">
            <label htmlFor="sort-filter">Sort Shops</label>

            <select
              id="sort-filter"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
            >
              <option value="nearest">Nearest First</option>
              <option value="name">Shop Name</option>
            </select>
          </div>

          {/* GET LOCATION BUTTON */}

          <div className="shops-filter-group">
            <label>Location</label>

            <button
              type="button"
              onClick={getUserLocation}
              disabled={locationStatus === "loading"}
              style={{
                padding: "12px 18px",
                border: "none",
                borderRadius: "6px",
                backgroundColor: "#294b38",
                color: "#ffffff",
                fontSize: "14px",
                fontWeight: "600",
                cursor:
                  locationStatus === "loading" ? "wait" : "pointer",
                opacity: locationStatus === "loading" ? 0.7 : 1,
              }}
            >
              {locationStatus === "loading"
                ? "Getting Location..."
                : locationStatus === "success"
                ? "✓ Location Enabled"
                : "⌖ Get My Location"}
            </button>
          </div>
        </div>

        {/* LOCATION STATUS */}

        {locationStatus === "success" && (
          <p
            style={{
              color: "#294b38",
              marginTop: "12px",
              fontSize: "14px",
            }}
          >
            ✓ Your location is detected. Distances are calculated
            using the Haversine formula. Pashmkaar's distance is
            approximate because its exact storefront coordinates
            have not yet been confirmed.
          </p>
        )}

        {locationStatus === "error" && (
          <p
            style={{
              color: "#a33b32",
              marginTop: "12px",
              fontSize: "14px",
            }}
          >
            {locationError}
          </p>
        )}

        {/* RESULTS */}

        <div className="shops-results" data-aos="fade-up">
          <h3>{filteredShops.length} Shops Found</h3>

          <p>
            {userLocation
              ? "Distances are straight-line estimates from your current location. Some demo listings use approximate coordinates."
              : "Sample listings for demonstration. Click Get My Location to calculate distances from your current location."}
          </p>
        </div>

        {/* SHOP GRID */}

        <div className="shops-grid">
          {filteredShops.length > 0 ? (
            filteredShops.map((shop, index) => {
              const cardContent = (
                <>
                  <div className="shop-image">
                    <img
                      src={shop.image}
                      alt={`${shop.specialty} showroom reference`}
                      loading="lazy"
                      onError={(e) => {
                        e.currentTarget.style.display = "none";
                      }}
                    />

                    <span>{shop.specialty}</span>
                  </div>

                  <div className="shop-info">
                    <h3>{shop.name}</h3>

                    <p className="shop-location">
                      <span>⌖</span> {shop.location}
                    </p>

                    <p className="shop-distance">
                      {shop.calculatedDistance.toFixed(2)} km
                      {userLocation
                        ? " · Estimated distance"
                        : " · Sample distance"}
                    </p>

                    <div className="shop-price">
                      <span>
                        {shop.isReal
                          ? "Product prices"
                          : "Typical price range"}
                      </span>

                      <strong>{shop.priceRange}</strong>
                    </div>

                    <p className="shop-demo-label">
                      {shop.isReal
                        ? "Real shop location · Sample product data"
                        : "Demonstration listing · Not a verified shop"}
                    </p>

                    {shop.href && (
                      <span className="shop-view-link">
                        View Shop & Products →
                      </span>
                    )}
                  </div>
                </>
              );

              return shop.isReal ? (
                <article
                  className="shop-card"
                  key={shop.id}
                  data-aos="fade-up"
                  data-aos-delay={index * 100}
                >
                  <Link
                    href={shop.href}
                    style={{
                      textDecoration: "none",
                      color: "inherit",
                      display: "block",
                    }}
                  >
                    {cardContent}
                  </Link>

                  <div
                    className="shop-map-actions"
                    style={{
                      display: "flex",
                      flexWrap: "wrap",
                      gap: "10px",
                      padding: "0 20px 20px",
                    }}
                  >
                    <a
                      href={shop.mapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{
                        color: "#294b38",
                        fontWeight: "600",
                        fontSize: "14px",
                        textDecoration: "underline",
                      }}
                    >
                    
                    </a>

                    <a
                      href={shop.directionsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{
                        color: "#294b38",
                        fontWeight: "600",
                        fontSize: "14px",
                        textDecoration: "underline",
                      }}
                    >
                      Get Directions ↗
                    </a>
                  </div>
                </article>
              ) : (
                <article
                  className="shop-card"
                  key={shop.id}
                  data-aos="fade-up"
                  data-aos-delay={index * 100}
                >
                  {cardContent}
                </article>
              );
            })
          ) : (
            <div className="shops-empty">
              <h3>No shops found</h3>
              <p>Try changing your search or budget.</p>
            </div>
          )}
        </div>

        {/* BACK LINK */}

        <div className="shops-back" data-aos="fade-up">
          <Link href="/explore">← Back to Explore</Link>
        </div>
      </section>
    </main>
  );
}
