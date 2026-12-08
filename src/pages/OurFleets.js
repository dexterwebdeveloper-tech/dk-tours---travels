
import React, { useState } from "react";
import "./OurFleets.css";

const fleetData = [
  {
    id: 1,
    name: "Swift Dzire",
    category: "Sedan",
    image: "/images/fleet/Swift-Dzire.jpg",
    seats: "4 Passengers",
    luggage: "2 Bags",
    type: "AC Sedan",
    description:
      "A comfortable and economical sedan for Mumbai local travel, airport transfers, business meetings and short outstation journeys.",
    features: [
      "Airport Transfers",
      "Local Travel",
      "Outstation Trips",
    ],
  },
  {
    id: 2,
    name: "Maruti Suzuki Ertiga",
    category: "SUV / MUV",
    image: "/images/fleet/Ertiga.jpg",
    seats: "6 Passengers",
    luggage: "3 Bags",
    type: "AC MUV",
    description:
      "Enjoy spacious seating and comfortable journeys with Ertiga, ideal for family vacations, weekend getaways and Mumbai outstation cab bookings.",
    features: [
      "Family Trips",
      "Weekend Tours",
      "Outstation Travel",
    ],
  },
  {
    id: 3,
    name: "Toyota Rumion",
    category: "SUV / MUV",
    image: "/images/fleet/Toyota-Rumion.jpg",
    seats: "6 Passengers",
    luggage: "3 Bags",
    type: "AC MUV",
    description:
      "Toyota Rumion offers a practical combination of passenger comfort and spacious interiors for family tours, airport pickups and intercity travel.",
    features: [
      "Family Travel",
      "Airport Pickup",
      "Long Journeys",
    ],
  },
  {
    id: 4,
    name: "Kia Carens",
    category: "SUV / MUV",
    image: "/images/fleet/kia.jpg",
    seats: "6 Passengers",
    luggage: "3 Bags",
    type: "Premium MUV",
    description:
      "Experience modern interiors and relaxed seating with Kia Carens for corporate transportation, family holidays and premium outstation trips.",
    features: [
      "Corporate Travel",
      "Premium Comfort",
      "Family Holidays",
    ],
  },
  // {
  //   id: 5,
  //   name: "Toyota Innova",
  //   category: "SUV / MUV",
  //   image: "/images/fleet/innova.jpg",
  //   seats: "6–7 Passengers",
  //   luggage: "3–4 Bags",
  //   type: "AC MUV",
  //   description:
  //     "A dependable travel choice for long-distance journeys, pilgrimage tours, family outings and comfortable group transportation from Mumbai.",
  //   features: [
  //     "Pilgrimage Tours",
  //     "Family Outings",
  //     "Long Distance",
  //   ],
  // },
   {
    id: 5,
    name: "Toyota Innova Crysta",
    category: "Premium",
    image: "/images/fleet/Innova-Crysta.jpg",
    seats: "6–7 Passengers",
    luggage: "3–4 Bags",
    type: "Premium MUV",
    description:
      "Travel in premium comfort with Innova Crysta, suitable for executive airport transfers, corporate trips, luxury family tours and intercity journeys.",
    features: [
      "Executive Travel",
      "Airport Transfers",
      "Premium Tours",
    ],
  },
  {
  id: 6,
  name: "Toyota Innova Hycross",
  category: "Premium",
  image: "/images/fleet/hycross.jpeg",
  seats: "6–7 Passengers",
  luggage: "3–4 Bags",
  type: "AC Premium MUV",
  description:
    "A premium travel choice offering superior comfort, spacious seating and a smooth ride for long-distance journeys, family outings, business trips and outstation travel from Mumbai.",
  features: [
    "Premium Family Travel",
    "Outstation Trips",
    "Business Travel",
  ],
},
 
  {
    id: 7,
    name: "Tempo Traveller",
    category: "Group Vehicles",
    image: "/images/fleet/Tempo-Traveller.jpg",
    seats: "9–26 Passengers",
    luggage: "Group Luggage",
    type: "Group Traveller",
    description:
      "Make group journeys convenient with Tempo Traveller rentals for family functions, corporate outings, pilgrimage packages and sightseeing tours.",
    features: [
      "Group Tours",
      "Corporate Outings",
      "Wedding Travel",
    ],
  },
  {
    id: 8,
    name: "Force Urbania",
    category: "Group Vehicles",
    image: "/images/fleet/Urbania-Bus.jpg",
    seats: "10–17 Passengers",
    luggage: "Group Luggage",
    type: "Premium Traveller",
    description:
      "Discover premium group transportation with Force Urbania, featuring modern interiors and comfortable seating for corporate events and luxury tours.",
    features: [
      "Luxury Group Tours",
      "Corporate Events",
      "Family Vacations",
    ],
  },
  {
    id: 9,
    name: "Mini Bus",
    category: "Group Vehicles",
    image: "/images/fleet/Mini-Bus.jpg",
    seats: "20–32 Passengers",
    luggage: "Group Luggage",
    type: "Group Bus",
    description:
      "Convenient transportation for larger groups attending weddings, corporate picnics, educational trips, religious tours and special events.",
    features: [
      "Corporate Picnics",
      "Wedding Groups",
      "Educational Trips",
    ],
  },
];

const categories = [
  {
    name: "All Vehicles",
    icon: "fas fa-th-large",
  },
  {
    name: "Sedan",
    icon: "fas fa-car",
  },
  {
    name: "SUV / MUV",
    icon: "fas fa-car-side",
  },
  {
    name: "Premium",
    icon: "fas fa-star",
  },
  {
    name: "Group Vehicles",
    icon: "fas fa-shuttle-van",
  },
];

const fleetBenefits = [
  {
    icon: "fas fa-car-side",
    title: "Multiple Vehicle Options",
    description:
      "Choose from economical sedans, spacious MUVs, premium cars and group travel vehicles.",
  },
  {
    icon: "fas fa-user-tie",
    title: "Professional Drivers",
    description:
      "Enjoy convenient journeys with experienced drivers familiar with local and outstation routes.",
  },
  {
    icon: "fas fa-route",
    title: "Flexible Travel Solutions",
    description:
      "Vehicle rental options for airport transfers, corporate travel, family holidays and group tours.",
  },
  {
    icon: "fas fa-headset",
    title: "Booking Assistance",
    description:
      "Get assistance with vehicle selection, travel planning and cab rental requirements.",
  },
];

const OurFleets = () => {
  const [activeCategory, setActiveCategory] =
    useState("All Vehicles");

  const filteredFleets =
    activeCategory === "All Vehicles"
      ? fleetData
      : fleetData.filter(
          (vehicle) => vehicle.category === activeCategory
        );

  const whatsappMessage = encodeURIComponent(
    "Hello DK Tours & Travels, I would like to enquire about your vehicle rental services. Please share vehicle availability and booking details."
  );

  const whatsappUrl =
    `https://wa.me/917498222026?text=${whatsappMessage}`;

  return (



<>


     <section className="vir-breadcrumb-hero">
        <div className="vir-breadcrumb-container">
          <div className="vir-breadcrumb-content">
            <span className="vir-breadcrumb-label">
              DK Tours & Travels
            </span>

            <h1>Our Fleets</h1>
          </div>
        </div>

        <div className="vir-breadcrumb-bottom-line" />
      </section>
    <main className="dkfleet-page">

      {/* HERO SECTION */}

      {/* <section className="dkfleet-hero">
        <div className="container">

          <div className="dkfleet-hero-content">

            <span className="dkfleet-eyebrow">
              <i className="fas fa-car-side" />
              DK TOURS & TRAVELS
            </span>

            <h1>
              Our <span>Fleets</span>
            </h1>

            <p>
              Explore our range of comfortable sedans,
              spacious MUVs, premium cars, Tempo Travellers,
              Urbania and Mini Buses for every travel
              requirement.
            </p>

            <nav
              className="dkfleet-breadcrumb"
              aria-label="Breadcrumb"
            >
              <a href="/">Home</a>

              <i className="fas fa-chevron-right" />

              <span>Our Fleets</span>
            </nav>

          </div>

        </div>
      </section> */}

      {/* FLEET SECTION */}

      <section className="dkfleet-section">
        <div className="container">

          <div className="dkfleet-section-heading">

            <span className="dkfleet-subtitle">
              EXPLORE OUR VEHICLES
            </span>

            <h2>
              Find the Perfect Vehicle
              <span> for Your Journey</span>
            </h2>

            <p>
              DK Tours & Travels offers a diverse range of
              cab rental options in Mumbai, Navi Mumbai and
              Thane for local transportation, airport
              transfers, outstation trips, corporate travel
              and group tours. Select a vehicle that suits
              your passenger requirements, travel preferences
              and journey plans.
            </p>

          </div>

          {/* CATEGORY FILTERS */}

          <div
            className="dkfleet-filters"
            aria-label="Filter vehicles"
          >

            {categories.map((category) => (

              <button
                type="button"
                key={category.name}
                className={`dkfleet-filter-btn ${
                  activeCategory === category.name
                    ? "active"
                    : ""
                }`}
                aria-pressed={
                  activeCategory === category.name
                }
                onClick={() =>
                  setActiveCategory(category.name)
                }
              >

                <i className={category.icon} />

                <span>{category.name}</span>

              </button>

            ))}

          </div>

          {/* RESULT COUNT */}

          <div className="dkfleet-results">

            <div>
              <span className="dkfleet-result-dot" />

              <strong>{activeCategory}</strong>
            </div>

            <p aria-live="polite">
              Showing {filteredFleets.length} of{" "}
              {fleetData.length} vehicles
            </p>

          </div>

          {/* VEHICLE CARDS */}

          <div className="row g-4">

            {filteredFleets.map((vehicle) => (

              <div
                className="col-12 col-md-4"
                key={vehicle.id}
              >

                <article className="dkfleet-card">

                  {/* VEHICLE IMAGE */}

                  <div className="dkfleet-image-box">

                    <span className="dkfleet-category-badge">
                      {vehicle.category}
                    </span>

                    <span className="dkfleet-ac-badge">
                      <i className="fas fa-snowflake" />
                      AC
                    </span>

                    <img
                      src={vehicle.image}
                      alt={`${vehicle.name} on rent in Mumbai by DK Tours & Travels`}
                      loading="lazy"
                      className="dkfleet-image"
                    />

                  </div>

                  {/* VEHICLE CONTENT */}

                  <div className="dkfleet-card-content">

                    <div className="dkfleet-card-title">

                      <div>

                        <span className="dkfleet-vehicle-type">
                          {vehicle.type}
                        </span>

                        <h3>{vehicle.name}</h3>

                      </div>

                      <div className="dkfleet-car-icon">

                        <i
                          className={
                            vehicle.category ===
                            "Group Vehicles"
                              ? "fas fa-shuttle-van"
                              : "fas fa-car-side"
                          }
                        />

                      </div>

                    </div>

                    {/* VEHICLE SPECIFICATIONS */}

                    <div className="dkfleet-specifications">

                      <div className="dkfleet-spec-item">

                        <i className="fas fa-users" />

                        <div>
                          <small>Seating</small>
                          <strong>{vehicle.seats}</strong>
                        </div>

                      </div>

                      <div className="dkfleet-spec-item">

                        <i className="fas fa-suitcase" />

                        <div>
                          <small>Luggage</small>
                          <strong>{vehicle.luggage}</strong>
                        </div>

                      </div>

                    </div>

                    {/* DESCRIPTION */}

                    <p className="dkfleet-description">
                      {vehicle.description}
                    </p>

                    {/* SUITABLE FOR */}

                    <div className="dkfleet-feature-area">

                      <span className="dkfleet-feature-label">
                        IDEAL FOR
                      </span>

                      <div className="dkfleet-features">

                        {vehicle.features.map((feature) => (

                          <span
                            className="dkfleet-feature"
                            key={feature}
                          >

                            <i className="fas fa-check" />

                            {feature}

                          </span>

                        ))}

                      </div>

                    </div>

                  </div>

                  {/* CARD BOTTOM */}

                  <div className="dkfleet-card-bottom">

                    <span>
                      <i className="fas fa-user-tie" />
                      With Driver
                    </span>

                    <span>
                      <i className="fas fa-route" />
                      Local & Outstation
                    </span>

                  </div>

                </article>

              </div>

            ))}

          </div>

          <p className="dkfleet-capacity-note">
            <i className="fas fa-info-circle" />
            Seating capacity, luggage space and vehicle
            configurations may vary. Please confirm your
            requirements with our booking team.
          </p>

        </div>
      </section>

      {/* WHY CHOOSE OUR FLEET */}

      <section className="dkfleet-benefits-section">
        <div className="container">

          <div className="dkfleet-section-heading">

            <span className="dkfleet-subtitle">
              TRAVEL WITH CONFIDENCE
            </span>

            <h2>
              Why Choose
              <span> Our Fleet?</span>
            </h2>

            <p>
              From individual airport journeys to large
              group tours, DK Tours & Travels helps you
              select suitable transportation for a
              comfortable travel experience.
            </p>

          </div>

          <div className="row g-3">

            {fleetBenefits.map((benefit) => (

              <div
                className="col-12 col-sm-6 col-lg-3"
                key={benefit.title}
              >

                <div className="dkfleet-benefit-card">

                  <div className="dkfleet-benefit-icon">
                    <i className={benefit.icon} />
                  </div>

                  <h3>{benefit.title}</h3>

                  <p>{benefit.description}</p>

                </div>

              </div>

            ))}

          </div>

        </div>
      </section>

      {/* FLEET BOOKING ASSISTANCE */}

      <section className="dkfleet-contact-section">
        <div className="container">

          <div className="dkfleet-contact-box">

            <div className="dkfleet-contact-content">

              <div className="dkfleet-contact-icon">
                <i className="fas fa-headset" />
              </div>

              <div>

                <span>LET US HELP YOU TRAVEL</span>

                <h2>Need Help Choosing a Vehicle?</h2>

                <p>
                  Connect with DK Tours & Travels for vehicle
                  availability, cab rental information and
                  customized travel requirements.
                </p>

              </div>

            </div>

            <div className="dkfleet-contact-actions">

              <a
                href="tel:+917498222026"
                className="dkfleet-call-btn"
              >

                <i className="fas fa-phone-alt" />

                +91 7498222026

              </a>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="dkfleet-whatsapp-btn"
              >

                <i className="fab fa-whatsapp" />

                WhatsApp Us

              </a>

            </div>

          </div>

        </div>
      </section>

    </main>
</>
  );
};

export default OurFleets;
