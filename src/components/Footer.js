import React, { useState, useMemo } from "react";
import { Link } from "react-router-dom";
import "./Footer.css";

const CONTACT = {
  name: "DK Tours & Travels",
  phones: [
    "+91 7498222026",
    "+91 8169411406",
    "+91 9405802004",
    "+91 9022690240",
  ],
  phoneLinks: [
    "tel:+917498222026",
    "tel:+918169411406",
    "tel:+919405802004",
    "tel:+919022690240",
  ],
  whatsapp: "917498222026",
  email: "booking@dktourstravels.com",
  website: "https://www.dktourstravels.com/",
  address:
    "Ganganagar Chs Sector, 20, Sector 15 Rd, Sector 16, Kopar Khairane, Navi Mumbai, Maharashtra - 400709",
};

const footerMenus = [
  {
    title: "Our Services",
    links: [
      { name: "Mumbai Outstation Cabs", path: "/mumbai-outstation-cabs" },
      { name: "Mumbai to Mahabaleshwar Cab", path: "/mumbai-to-mahabaleshwar-cab" },
      { name: "Mumbai to Goa Cabs", path: "/mumbai-to-goa-cabs" },
      { name: "Mumbai to Shirdi Cab", path: "/mumbai-to-shirdi-cab" },
      { name: "Mumbai to Nashik Cab", path: "/mumbai-to-nashik-cab" },
      { name: "Mumbai to Kolhapur Cab", path: "/mumbai-to-kolhapur-cab" },
      { name: "Mumbai to Pune Cab", path: "/mumbai-to-pune-cab" },
      { name: "Mumbai to Aurangabad Cab", path: "/mumbai-to-aurangabad-cab" },
      { name: "Mumbai to Bhimashankar Cab", path: "/mumbai-to-bhimashankar-cab" },
      { name: "Mumbai to Ashtavinayak Cab Service", path: "/mumbai-to-ashtavinayak-cab-service" },
      { name: "Mumbai to 5 Jyotirlinga Cab", path: "/mumbai-to-5-jyotirlinga-cab" },
      { name: "Mumbai to Lonavala Cab", path: "/mumbai-to-lonavala-cab" },
      { name: "Mumbai to Konkan Darshan Cab Booking", path: "/mumbai-to-konkan-darshan-cab-booking" },
      { name: "Mumbai to Alibaug Cab", path: "/mumbai-to-alibaug-cab" },
      { name: "Mumbai to Ahmednagar Cab", path: "/mumbai-to-ahmednagar-cab" },
      { name: "Mumbai to Matheran Cab", path: "/mumbai-to-matheran-cab" },
      { name: "Mumbai to Jalgaon Cab Booking / Dhule", path: "/mumbai-to-jalgaon-cab-booking-dhule" },
      { name: "Mumbai to Lavasa Cab", path: "/mumbai-to-lavasa-cab" },
      { name: "Mumbai to Panchgani Cab", path: "/mumbai-to-panchgani-cab" },
      { name: "Mumbai to Khandala Taxi Fare", path: "/mumbai-to-khandala-taxi-fare" },
      { name: "Mumbai to Surat Cab", path: "/mumbai-to-surat-cab" },
      { name: "Mumbai to Ahmedabad Cab", path: "/mumbai-to-ahmedabad-cab" },
      { name: "Mumbai to Narmada Parikrama Cab Booking", path: "/mumbai-to-narmada-parikrama-cab-booking" },
      { name: "Mumbai to Baroda Cabs", path: "/mumbai-to-baroda-cabs" },
      { name: "Mumbai to Daman Taxi", path: "/mumbai-to-daman-taxi" },
      { name: "Mumbai to Vapi Cab", path: "/mumbai-to-vapi-cab" },
      { name: "Mumbai to Bangalore Cab", path: "/mumbai-to-bangalore-cab" },
      { name: "Mumbai to Indore Cab", path: "/mumbai-to-indore-cab" },
      { name: "Mumbai to Jaipur Taxi", path: "/mumbai-to-jaipur-taxi" },
      { name: "Mumbai Airport to Pune Cabs", path: "/mumbai-airport-to-pune-cabs" },
      { name: "Mumbai to Imagica Cab", path: "/mumbai-to-imagica-cab" },
      { name: "Cab Service in Mumbai", path: "/cab-service-in-mumbai" },
      { name: "Best Taxi Service in Mumbai", path: "/best-taxi-service-in-mumbai" },
      { name: "Online Taxi Booking Mumbai", path: "/online-taxi-booking-mumbai" },
      { name: "Mumbai Darshan Cabs", path: "/mumbai-darshan-cabs" },
      { name: "Wedding Car Rental Mumbai", path: "/wedding-car-rental-mumbai" },
      { name: "One Way Cab Service", path: "/one-way-cab-service" },
      { name: "Corporate Cab Services in Mumbai", path: "/corporate-cab-services-in-mumbai" },
      { name: "Cab Companies in Mumbai", path: "/cab-companies-in-mumbai" },
      { name: "Mumbai Car Rental Service", path: "/mumbai-car-rental-service" },
      { name: "Round Trip Cab Booking Mumbai", path: "/round-trip-cab-booking-mumbai" },
      { name: "Cab Service in Thane", path: "/cab-service-in-thane" },
      { name: "Cab Service Near Me Mumbai", path: "/cab-service-near-me-mumbai" },
      { name: "Swift Dzire on Rent in Mumbai", path: "/swift-dzire-on-rent-in-mumbai" },
      { name: "Cab Service in Navi Mumbai", path: "/cab-service-in-navi-mumbai" },
      { name: "Taxi Service at Mumbai International Airport", path: "/taxi-service-at-mumbai-international-airport" },
      { name: "Cab Service in Kalyan / Cab Service in Dombivali", path: "/cab-service-in-kalyan-cab-service-in-dombivali" },
    ],
  },
  {
    title: "Popular Outstation Routes",
    links: [
      { name: "Innova Car Rental Mumbai", path: "/innova-car-rental-mumbai" },
      { name: "Innova Crysta on Rent in Mumbai", path: "/innova-crysta-on-rent-in-mumbai" },
      { name: "Ertiga On Rent in Mumbai", path: "/ertiga-on-rent-in-mumbai" },
      { name: "Sedan Cab Service Mumbai", path: "/sedan-cab-service-mumbai" },
      { name: "Tempo Traveller On Rent Mumbai", path: "/tempo-traveller-on-rent-mumbai" },
      { name: "Mini Bus on Rent in Mumbai", path: "/mini-bus-on-rent-in-mumbai" },
      { name: "Kia Carens Cab Service in Mumbai", path: "/kia-carens-cab-service-in-mumbai" },
      { name: "Toyota Etios on Rent in Mumbai", path: "/toyota-etios-on-rent-in-mumbai" },
      { name: "Car Rental Mumbai", path: "/car-rental-mumbai" },
      { name: "Explore India / Pan India Cab Booking Services", path: "/explore-india-pan-india-cab-booking-services" },
      { name: "Mumbai to Pandharpur Akkalkot Tuljapur Cab Booking", path: "/mumbai-to-pandharpur-akkalkot-tuljapur-cab-booking" },
      { name: "Outstation Taxi Service in Mumbai", path: "/outstation-taxi-service-in-mumbai" },
      { name: "Car Hire for Outstation in Mumbai", path: "/car-hire-for-outstation-in-mumbai" },
      { name: "Mumbai to Hyderabad Cabs", path: "/mumbai-to-hyderabad-cabs" },
      { name: "Mumbai Cab Service", path: "/mumbai-cab-service" },
      { name: "Best Cab Service in Mumbai", path: "/best-cab-service-in-mumbai" },
      { name: "Mumbai to Ayodhya Cab", path: "/mumbai-to-ayodhya-cab" },
      { name: "Mumbai to Saputara Cabs", path: "/mumbai-to-saputara-cabs" },
      { name: "Mumbai to Bhopal Cab", path: "/mumbai-to-bhopal-cab" },
      { name: "Mumbai to Telangana Cab Service", path: "/mumbai-to-telangana-cab-service" },
      { name: "Mumbai to Shani Shingnapur Cab", path: "/mumbai-to-shani-shingnapur-cab" },
      { name: "Mumbai to Trimbakeshwar Cab", path: "/mumbai-to-trimbakeshwar-cab" },
      { name: "Mumbai Airport to Vadodara Cab", path: "/mumbai-airport-to-vadodara-cab" },
      { name: "Mumbai to Solapur Cab", path: "/mumbai-to-solapur-cab" },
      { name: "Mumbai to Ratnagiri Cab", path: "/mumbai-to-ratnagiri-cab" },
      { name: "Mumbai to Grishneshwar Cab", path: "/mumbai-to-grishneshwar-cab" },
      { name: "Mumbai to Palghar Cab", path: "/mumbai-to-palghar-cab" },
      { name: "Mumbai to Ujjain Cab", path: "/mumbai-to-ujjain-cab" },
      { name: "Mumbai to Jaipur Cab", path: "/mumbai-to-jaipur-cab" },
      { name: "Mumbai to Gujarat Cab", path: "/mumbai-to-gujarat-cab" },
      { name: "Innova On Rent Mumbai", path: "/innova-on-rent-mumbai" },
      { name: "Kia Carens On Rent in Mumbai", path: "/kia-carens-on-rent-in-mumbai" },
      { name: "Navi Mumbai Airport Cab", path: "/navi-mumbai-airport-cab" },
      { name: "Navi Mumbai Airport Cab Service", path: "/navi-mumbai-airport-cab-service" },
      { name: "Navi Mumbai Airport to Pune Cab", path: "/navi-mumbai-airport-to-pune-cab" },
      { name: "Navi Mumbai Airport to Nashik Cab", path: "/navi-mumbai-airport-to-nashik-cab" },
      { name: "Online Cab Booking Navi Mumbai Airport", path: "/online-cab-booking-navi-mumbai-airport" },
      { name: "Navi Mumbai Airport to Lonavala Cabs", path: "/navi-mumbai-airport-to-lonavala-cabs" },
      { name: "Mumbai Airport Cab Service", path: "/mumbai-airport-cab-service" },
      { name: "Navi Mumbai to Mahabaleshwar Cab", path: "/navi-mumbai-to-mahabaleshwar-cab" },
    ],
  },
  {
    title: "Our Fleets",
    links: [
      { name: "Navi Mumbai to Shirdi Taxi Fare", path: "/navi-mumbai-to-shirdi-taxi-fare" },
      { name: "Navi Mumbai Taxi Service", path: "/navi-mumbai-taxi-service" },
      { name: "Cheapest Cab Service in Mumbai", path: "/cheapest-cab-service-in-mumbai" },
      { name: "Navi Mumbai to Kolhapur Cab", path: "/navi-mumbai-to-kolhapur-cab" },
      { name: "Innova Crysta on Rent in Navi Mumbai", path: "/innova-crysta-on-rent-in-navi-mumbai" },
      { name: "Ertiga on Rent in Navi Mumbai", path: "/ertiga-on-rent-in-navi-mumbai" },
      { name: "Swift Dzire on Rent in Navi Mumbai", path: "/swift-dzire-on-rent-in-navi-mumbai" },
      { name: "Navi Mumbai Airport to Goa Cabs", path: "/navi-mumbai-airport-to-goa-cabs" },
      { name: "Navi Mumbai International Airport Cab", path: "/navi-mumbai-international-airport-cab" },
      { name: "Navi Mumbai to Ashtavinayak Cab Service", path: "/navi-mumbai-to-ashtavinayak-cab-service" },
      { name: "Navi Mumbai to 5 Jyotirlinga Darshan Cab", path: "/navi-mumbai-to-5-jyotirlinga-darshan-cab" },
      { name: "Round Trip Cab Navi Mumbai", path: "/round-trip-cab-navi-mumbai" },
      { name: "Outstation Cab Service Navi Mumbai", path: "/outstation-cab-service-navi-mumbai" },
      { name: "Navi Mumbai to Pune Daily Cab Service", path: "/navi-mumbai-to-pune-daily-cab-service" },
      { name: "Navi Mumbai Corporate Cab Service", path: "/navi-mumbai-corporate-cab-service" },
      { name: "Navi Mumbai International Airport (NMIA) Cabs", path: "/navi-mumbai-international-airport-nmia-cabs" },
      { name: "Mumbai to Nashik Cab", path: "/mumbai-to-nashik-cab" },
      { name: "Mumbai to Khatu Shyam Cab", path: "/mumbai-to-khatu-shyam-cab" },
      { name: "Mumbai to Nagpur Cab", path: "/mumbai-to-nagpur-cab" },
      { name: "Mumbai to Pimpri Chinchwad Cabs", path: "/mumbai-to-pimpri-chinchwad-cabs" },
      { name: "Navi Mumbai to Goa Cab Service", path: "/navi-mumbai-to-goa-cab-service" },
      { name: "Mumbai Airport to Goa Cab", path: "/mumbai-airport-to-goa-cab" },
      { name: "Mumbai to Goa One Way Cab", path: "/mumbai-to-goa-one-way-cab" },
      { name: "Thane to Goa Cabs", path: "/thane-to-goa-cabs" },
      { name: "Best Mumbai to Goa Cab Service", path: "/best-mumbai-to-goa-cab-service" },
      { name: "Mumbai to Goa Cab Booking", path: "/mumbai-to-goa-cab-booking" },
      { name: "Kharghar Taxi Services", path: "/kharghar-taxi-services" },
      { name: "Mumbai Airport Cabs", path: "/mumbai-airport-cabs" },
      { name: "Cab Service in Kopar Khairane", path: "/cab-service-in-kopar-khairane" },
      { name: "Cab Service in Airoli", path: "/cab-service-in-airoli" },
      { name: "Cab Service in Ghansoli", path: "/cab-service-in-ghansoli" },
      { name: "Cab Service Mahape", path: "/cab-service-mahape" },
      { name: "Cabs Service Turbhe", path: "/cabs-service-turbhe" },
      { name: "Cab Service in Vashi", path: "/cab-service-in-vashi" },
      { name: "Cab Service In Nerul", path: "/cab-service-in-nerul" },
      { name: "Cab Service in CBD Belapur", path: "/cab-service-in-cbd-belapur" },
      { name: "Cab Service in New Panvel", path: "/cab-service-in-new-panvel" },
      { name: "Cab Service in Taloja", path: "/cab-service-in-taloja" },
      { name: "Mumbai Corporate Cabs Service", path: "/mumbai-corporate-cabs-service" },
    ],
  },
];

/* =========================================
   SERVICE CATEGORIES
========================================= */

const categories = [
  { name: "All Services", icon: "fas fa-th-large" },
  { name: "Outstation Cabs", icon: "fas fa-route" },
  { name: "Airport Transfers", icon: "fas fa-plane" },
  { name: "Vehicle Rentals", icon: "fas fa-car" },
  { name: "Navi Mumbai", icon: "fas fa-map-marked-alt" },
  { name: "Local Cab Services", icon: "fas fa-taxi" },
  { name: "Darshan & Tours", icon: "fas fa-place-of-worship" },
  { name: "Corporate Travel", icon: "fas fa-briefcase" },
];

/* =========================================
   CATEGORY FILTER
========================================= */

const getCategory = (name) => {
  const text = name.toLowerCase();
  const matched = [];

  if (/airport|nmia/.test(text)) {
    matched.push("Airport Transfers");
  }

  if (
    /innova|crysta|ertiga|dzire|sedan|tempo traveller|mini bus|kia carens|etios|car rental|car hire|on rent/.test(text)
  ) {
    matched.push("Vehicle Rentals");
  }

  if (
    /shirdi|bhimashankar|ashtavinayak|jyotirlinga|darshan|parikrama|pandharpur|akkalkot|tuljapur|ayodhya|shani shingnapur|trimbakeshwar|grishneshwar|ujjain|khatu shyam/.test(text)
  ) {
    matched.push("Darshan & Tours");
  }

  if (/corporate/.test(text)) {
    matched.push("Corporate Travel");
  }

  if (
    /navi mumbai|kopar khairane|airoli|ghansoli|mahape|turbhe|vashi|nerul|belapur|panvel|taloja|kharghar|nmia/.test(text)
  ) {
    matched.push("Navi Mumbai");
  }

  if (/\bto\b|outstation|one way|round trip|pan india/.test(text)) {
    matched.push("Outstation Cabs");
  }

  if (
    /cab service in|taxi service in|near me|local|cab companies|online taxi booking|mumbai cab service|navi mumbai taxi service|taxi services|cab service mahape|cabs service turbhe/.test(text) ||
    matched.length === 0
  ) {
    matched.push("Local Cab Services");
  }

  return matched;
};

/* =========================================
   SERVICE ICONS
========================================= */

const getCategoryIcon = (name) => {
  const text = name.toLowerCase();

  if (/airport|nmia/.test(text)) {
    return "fas fa-plane";
  }

  if (/tempo traveller|mini bus/.test(text)) {
    return "fas fa-shuttle-van";
  }

  if (/corporate/.test(text)) {
    return "fas fa-briefcase";
  }

  if (
    /darshan|jyotirlinga|shirdi|ashtavinayak|bhimashankar|parikrama|ayodhya|trimbakeshwar|grishneshwar|khatu shyam|pandharpur|ujjain/.test(text)
  ) {
    return "fas fa-place-of-worship";
  }

  if (/rental|on rent|car hire/.test(text)) {
    return "fas fa-car";
  }

  if (/\bto\b|outstation/.test(text)) {
    return "fas fa-route";
  }

  return "fas fa-taxi";
};

/* =========================================
   MAIN FOOTER COMPONENT
========================================= */

const Footer = () => {
  const [activeCategory, setActiveCategory] =
    useState("All Services");

  const [searchQuery, setSearchQuery] = useState("");
  const [visibleCount, setVisibleCount] = useState(8);
  const [showAll, setShowAll] = useState(false);

  const whatsappMessage = encodeURIComponent(
    "Hello DK Tours & Travels Team, I want to book a cab for my upcoming journey. Please share vehicle availability, rental charges and booking details. Thank you!"
  );

  const whatsappLink =
    `https://wa.me/${CONTACT.whatsapp}?text=${whatsappMessage}`;

  const mapLink =
    `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
      `${CONTACT.name}, ${CONTACT.address}`
    )}`;

  const mapEmbed =
    `https://maps.google.com/maps?q=${encodeURIComponent(
      `${CONTACT.name}, ${CONTACT.address}`
    )}&t=&z=15&ie=UTF8&iwloc=&output=embed`;

  /* Combine all keywords and remove duplicate URLs */

  const allServices = useMemo(() => {
    const links = footerMenus.flatMap((menu) => menu.links);

    return Array.from(
      new Map(
        links.map((link) => [link.path, link])
      ).values()
    );
  }, []);

  /* Search and category filtering */

  const filteredServices = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    return allServices.filter((service) => {
      const matchesCategory =
        activeCategory === "All Services" ||
        getCategory(service.name).includes(activeCategory);

      const matchesSearch =
        service.name.toLowerCase().includes(query) ||
        service.path.toLowerCase().includes(query);

      return matchesCategory && matchesSearch;
    });
  }, [allServices, activeCategory, searchQuery]);

  const visibleServices = showAll
    ? filteredServices
    : filteredServices.slice(0, visibleCount);

  const handleCategoryChange = (category) => {
    setActiveCategory(category);
    setVisibleCount(8);
    setShowAll(false);
  };

  const handleSearch = (event) => {
    setSearchQuery(event.target.value);
    setVisibleCount(8);
    setShowAll(false);
  };

  const handleReset = () => {
    setSearchQuery("");
    setActiveCategory("All Services");
    setVisibleCount(8);
    setShowAll(false);
  };

  const handleShowMore = () => {
    setVisibleCount((previous) => previous + 8);
  };

  const handleViewAll = () => {
    setShowAll((previous) => !previous);
    setVisibleCount(8);
  };

  return (
    <footer className="dk-footer">

      {/* =====================================
          POPULAR CAB SERVICES
      ===================================== */}

      <section className="dk-footer-services">
        <div className="container">

          <div className="dk-services-header">

            <div className="dk-services-heading">

              <span className="dk-section-tag">
                <i className="fas fa-route" />
                Explore Our Travel Network
              </span>

              <h2>
                Discover Our{" "}
                <span>Cab Services & Routes</span>
              </h2>

              <p>
                Find your preferred destination, airport
                transfer or vehicle rental with DK Tours
                & Travels.
              </p>

            </div>

            {/* Search Box */}

            <div className="dk-service-search">

              <i className="fas fa-search" />

              <input
                type="search"
                value={searchQuery}
                onChange={handleSearch}
                placeholder="Search cab services..."
                aria-label="Search cab services"
              />

              {searchQuery && (
                <button
                  type="button"
                  className="dk-search-clear"
                  onClick={() => {
                    setSearchQuery("");
                    setVisibleCount(8);
                    setShowAll(false);
                  }}
                  aria-label="Clear search"
                >
                  <i className="fas fa-times" />
                </button>
              )}

            </div>

          </div>

          {/* Category Buttons */}

          <div
            className="dk-service-filters"
            aria-label="Service categories"
          >

            {categories.map((category) => (
              <button
                type="button"
                key={category.name}
                className={`dk-filter-btn ${
                  activeCategory === category.name
                    ? "active"
                    : ""
                }`}
                onClick={() =>
                  handleCategoryChange(category.name)
                }
                aria-pressed={
                  activeCategory === category.name
                }
              >
                <i className={category.icon} />
                <span>{category.name}</span>
              </button>
            ))}

          </div>

          {/* Results Information */}

          <div
            className="dk-service-result"
            aria-live="polite"
          >

            <p>
              Showing{" "}
              <strong>{visibleServices.length}</strong>
              {" "}of{" "}
              <strong>{filteredServices.length}</strong>
              {" "}matching services
            </p>

            <span>
              <i className="fas fa-check-circle" />
              {allServices.length} Travel Services
            </span>

          </div>

          {/* Service Cards */}

          <div className="row g-3">

            {visibleServices.map((service, index) => (
              <div
                className="col-12 col-sm-6 col-lg-4 col-xl-3"
                key={service.path}
              >

                <Link
                  to={service.path}
                  className={`dk-service-card dk-service-color-${
                    (index % 4) + 1
                  }`}
                >

                  <div className="dk-service-icon">
                    <i
                      className={getCategoryIcon(
                        service.name
                      )}
                    />
                  </div>

                  <div className="dk-service-card-content">
                    <span className="dk-service-name">
                      {service.name}
                    </span>
                  </div>

                  <div className="dk-service-arrow">
                    <i className="fas fa-arrow-right" />
                  </div>

                </Link>

              </div>
            ))}

          </div>

          {/* Empty Search Result */}

          {filteredServices.length === 0 && (
            <div className="dk-service-empty">

              <div className="dk-empty-icon">
                <i className="fas fa-search" />
              </div>

              <h4>No Matching Services Found</h4>

              <p>
                Try searching for another destination
                or cab service.
              </p>

              <button
                type="button"
                onClick={handleReset}
                className="dk-show-more-btn"
              >
                <i className="fas fa-redo" />
                Reset Filters
              </button>

            </div>
          )}

          {/* Show More & View All */}

          {filteredServices.length > 8 && (
            <div className="dk-service-actions">

              {!showAll &&
                visibleCount < filteredServices.length && (
                  <button
                    type="button"
                    className="dk-show-more-btn"
                    onClick={handleShowMore}
                  >
                    <i className="fas fa-plus-circle" />
                    Show More Services
                  </button>
                )}

              <button
                type="button"
                className="dk-view-all-btn"
                onClick={handleViewAll}
              >
                {showAll ? "Show Less" : "View All Services"}

                <i
                  className={`fas ${
                    showAll
                      ? "fa-chevron-up"
                      : "fa-chevron-down"
                  }`}
                />
              </button>

            </div>
          )}

        </div>
      </section>

      {/* =====================================
          CONTACT SECTION
      ===================================== */}

      <section className="dk-footer-contact">
        <div className="container">

          <div className="dk-contact-heading">

            <span className="dk-section-tag">
              <i className="fas fa-headset" />
              Connect With Our Team
            </span>

            <h2>
              Contact <span>DK Tours & Travels</span>
            </h2>

            <p>
              Get assistance with cab bookings, vehicle
              availability and travel arrangements.
            </p>

          </div>

          <div className="row g-4">

            {/* Contact Details */}

            <div className="col-12 col-lg-6">

              <div className="dk-contact-card">

                <div className="dk-contact-brand">

                  <Link
                    to="/"
                    className="dk-footer-logo"
                    aria-label="DK Tours & Travels Home"
                  >
                    <img
                      src="/images/logo.jpg"
                      alt="DK Tours & Travels"
                      loading="lazy"
                    />
                  </Link>

                  <div>
                    <span>YOUR TRAVEL PARTNER</span>
                    <h3>DK Tours & Travels</h3>
                  </div>

                </div>

                <p className="dk-contact-description">
                  Comfortable cab services for Mumbai
                  outstation journeys, airport transfers,
                  corporate travel and family tours.
                </p>

                {/* Phone Numbers */}

                <div className="dk-contact-item">

                  <div className="dk-contact-icon">
                    <i className="fas fa-phone-alt" />
                  </div>

                  <div className="dk-contact-details">

                    <h4>Call for Cab Booking</h4>

                    <div className="dk-phone-grid">

                      {CONTACT.phones.map((phone, index) => (
                        <a
                          key={phone}
                          href={CONTACT.phoneLinks[index]}
                        >
                          {phone}
                        </a>
                      ))}

                    </div>

                  </div>

                </div>

                {/* Email */}

                <div className="dk-contact-item">

                  <div className="dk-contact-icon">
                    <i className="fas fa-envelope" />
                  </div>

                  <div className="dk-contact-details">

                    <h4>Email Address</h4>

                    <a href={`mailto:${CONTACT.email}`}>
                      {CONTACT.email}
                    </a>

                  </div>

                </div>

                {/* Address */}

                <div className="dk-contact-item">

                  <div className="dk-contact-icon">
                    <i className="fas fa-map-marker-alt" />
                  </div>

                  <div className="dk-contact-details">

                    <h4>Our Office Address</h4>

                    <address>
                      Ganganagar Chs Sector, 20,
                      <br />
                      Sector 15 Rd, Sector 16,
                      <br />
                      Kopar Khairane, Navi Mumbai,
                      <br />
                      Maharashtra - 400709
                    </address>

                  </div>

                </div>

                {/* Contact Buttons */}

                <div className="dk-contact-actions">

                  <a
                    href={CONTACT.phoneLinks[0]}
                    className="dk-call-btn"
                  >
                    <i className="fas fa-phone-alt" />
                    Call Now
                  </a>

                  <a
                    href={whatsappLink}
                    className="dk-whatsapp-btn"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <i className="fab fa-whatsapp" />
                    WhatsApp Us
                  </a>

                </div>

                {/* Contact Icons */}

                <div className="dk-footer-social">

                  <span>Stay Connected</span>

                  <div className="dk-social-links">

                    <a
                      href={whatsappLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="WhatsApp DK Tours & Travels"
                    >
                      <i className="fab fa-whatsapp" />
                    </a>

                    <a
                      href={CONTACT.phoneLinks[0]}
                      aria-label="Call DK Tours & Travels"
                    >
                      <i className="fas fa-phone-alt" />
                    </a>

                    <a
                      href={`mailto:${CONTACT.email}`}
                      aria-label="Email DK Tours & Travels"
                    >
                      <i className="fas fa-envelope" />
                    </a>

                    <a
                      href={CONTACT.website}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="DK Tours & Travels Website"
                    >
                      <i className="fas fa-globe" />
                    </a>

                    <a
                      href={mapLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="Find our office"
                    >
                      <i className="fas fa-map-marker-alt" />
                    </a>

                  </div>

                </div>

              </div>

            </div>

            {/* Google Map */}

            <div className="col-12 col-lg-6">

              <div className="dk-map-card">

                <div className="dk-map-header">

                  <div className="dk-map-icon">
                    <i className="fas fa-map-marked-alt" />
                  </div>

                  <div>
                    <h4>Visit Our Navi Mumbai Office</h4>
                    <p>Kopar Khairane, Maharashtra</p>
                  </div>

                </div>

                <div className="dk-map-frame">


<iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2871.6565091525117!2d73.0004467!3d19.1089908!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be7c0ce176fffff%3A0xc0131c454f32129e!2sGanga%20Sagar%20Chs!5e1!3m2!1sen!2sin!4v1796310655265!5m2!1sen!2sin" width="100%" height="100%"  allowfullscreen="" loading="lazy" referrerpolicy="strict-origin-when-cross-origin"></iframe>


                </div>

                <div className="dk-map-bottom">

                  <div>
                    <i className="fas fa-map-marker-alt" />
                    <span>Navi Mumbai, Maharashtra</span>
                  </div>

                  <a
                    href={mapLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="dk-direction-btn"
                  >
                    Get Directions
                    <i className="fas fa-arrow-up-right-from-square" />
                  </a>

                </div>

              </div>

            </div>

          </div>

          {/* =====================================
              BOOKING BANNER
          ===================================== */}

          <div className="dk-footer-booking">

            <div className="dk-booking-content">

              <div className="dk-booking-icon">
                <i className="fas fa-taxi" />
              </div>

              <div>

                <span>LET'S PLAN YOUR JOURNEY</span>

                <h3>
                  Ready for Your Next Road Trip?
                </h3>

                <p>
                  Choose your destination and book your
                  preferred cab with DK Tours & Travels.
                </p>

              </div>

            </div>

            <div className="dk-booking-actions">

              <a
                href={CONTACT.phoneLinks[0]}
                className="dk-booking-call"
              >
                <i className="fas fa-phone-alt" />
                Call Now
              </a>

              <a
                href={whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="dk-booking-whatsapp"
              >
                <i className="fab fa-whatsapp" />
                Book Your Cab
              </a>

            </div>

          </div>

        </div>
      </section>

      {/* =====================================
          COPYRIGHT SECTION
      ===================================== */}

      <div className="dk-footer-bottom">
        <div className="container">

          <div className="dk-footer-copyright">

            <p>
              All Rights Reserved &copy;{" "}
              {new Date().getFullYear()}{" "}
              <Link to="/">
                DK Tours & Travels
              </Link>
            </p>

            <div className="dk-footer-credit">

              <span>
                Developed By{" "}
                <a
                  href="https://www.dexterintelligence.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Dexter Intelligence
                </a>
              </span>

              <span className="dk-credit-divider">|</span>

              <span>
                Hosted By{" "}
                <a
                  href="https://www.urvahosting.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Urva Hosting
                </a>
              </span>

            </div>

          </div>

        </div>
      </div>

    </footer>
  );
};

export default Footer;