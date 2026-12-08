
import React from "react";
import { Link } from "react-router-dom";
import "./Services.css";

const services = [
  {
    id: 1,
    title: "24/7 Available Cab Service",
    image: "/images/services/24-7-Available-Cab-Service.jpg",
    link: "/24-7-available-cab-service",
    category: "Round The Clock Travel",
    icon: "fas fa-clock",
    description:
      "Book reliable cab services anytime in Mumbai with 24/7 availability for airport transfers, business meetings, emergency travel, family outings and outstation journeys. Enjoy convenient pickups and comfortable rides whenever you need them.",
    features: ["24/7 Availability", "Anytime Pickup"],
  },
  {
    id: 2,
    title: "Corporate Employee Cab Service",
    image: "/images/services/Corporate-Employee-cab.jpg",
    link: "/corporate-employee-cab-service",
    category: "Corporate Transportation",
    icon: "fas fa-briefcase",
    description:
      "Simplify employee transportation with reliable corporate cab services in Mumbai. We provide comfortable and punctual pickup and drop facilities for office employees, business professionals and corporate teams.",
    features: ["Employee Pickup & Drop", "Corporate Travel"],
  },
  {
    id: 3,
    title: "Mumbai Airport Cab Service",
    image: "/images/services/mumbai-airport-cab.jpg",
    link: "/mumbai-airport-cab-service",
    category: "Airport Transfers",
    icon: "fas fa-plane",
    description:
      "Enjoy hassle-free airport transportation with convenient Mumbai airport cab services. Get comfortable pickup and drop facilities for domestic and international flights, business travel and family airport transfers.",
    features: ["Airport Pickup & Drop", "On-Time Transfers"],
  },
  {
    id: 4,
    title: "Mumbai Local Cab Service",
    image: "/images/services/mumbai-service-cab.jpg",
    link: "/mumbai-local-cab-service",
    category: "Local City Travel",
    icon: "fas fa-car",
    description:
      "Explore Mumbai conveniently with private local cab services for shopping, office commutes, meetings, family outings, city sightseeing and everyday transportation needs.",
    features: ["Local City Travel", "Hourly & Full Day"],
  },
  {
    id: 5,
    title: "Online Cab Booking Service",
    image: "/images/services/Online-Cab-Booking-Service.jpg",
    link: "/online-cab-booking-service",
    category: "Easy Online Booking",
    icon: "fas fa-mobile-alt",
    description:
      "Book your preferred cab in Mumbai easily with a convenient online booking service. Choose comfortable vehicles for local travel, airport transfers, corporate transportation and outstation journeys.",
    features: ["Easy Online Booking", "Quick Reservations"],
  },
  {
    id: 6,
    title: "Mumbai Outstation Cab Service",
    image: "/images/services/Outstation-Cab-Service.jpg",
    link: "/mumbai-outstation-cab-service",
    category: "Outstation Travel",
    icon: "fas fa-route",
    description:
      "Travel beyond Mumbai with comfortable chauffeur-driven outstation cabs for weekend getaways, pilgrimage tours, family vacations, business trips and long-distance journeys.",
    features: ["One Way & Round Trip", "Long Distance Travel"],
  },
];

const Services = () => {
  return (
  <>
  

     <section className="vir-breadcrumb-hero">
        <div className="vir-breadcrumb-container">
          <div className="vir-breadcrumb-content">
            <span className="vir-breadcrumb-label">
              DK Tours & Travels
            </span>

            <h1>Services</h1>
          </div>
        </div>

        <div className="vir-breadcrumb-bottom-line" />
      </section>

    <section className="dkservices-section">
      <div className="container">

        {/* SECTION HEADING */}

        <div className="dkservices-heading">

          <div className="dkservices-subtitle">
            <span />
            <i className="fas fa-route" />
            DK TOURS & TRAVELS
            <span />
          </div>

          <h2>
            Explore Our <span>Cab Services</span>
          </h2>

          <p>
            Discover convenient cab services from Mumbai to
            popular destinations across Maharashtra and beyond.
            DK Tours & Travels offers comfortable travel options
            for family holidays, corporate journeys, pilgrimage
            tours and outstation trips.
          </p>

        </div>

        {/* SERVICE CARDS */}

        <div className="row g-4 justify-content-center">

          {services.map((service, index) => (
            <div
              className="col-12 col-md-4"
              key={service.id}
            >

              <Link
                to={service.link}
                className="dkservices-card"
                aria-label={`Explore ${service.title}`}
              >

                {/* DESTINATION IMAGE */}

                <div className="dkservices-image-box">

                  <img
                    src={service.image}
                    alt={service.title}
                    className="dkservices-image"
                    loading="lazy"
                    decoding="async"
                    width="750"
                    height="450"
                  />

                  <div className="dkservices-image-overlay" />

                  <div className="dkservices-category">
                    <i className={service.icon} />
                    {service.category}
                  </div>

                  <div className="dkservices-number">
                    {String(index + 1).padStart(2, "0")}
                  </div>

                  <div className="dkservices-image-route">
                    <i className="fas fa-map-marker-alt" />
                    Starting from Mumbai
                  </div>

                </div>

                {/* SERVICE CONTENT */}

                <div className="dkservices-content">

                  <div className="dkservices-title-row">

                    <div className="dkservices-icon">
                      <i className={service.icon} />
                    </div>

                    <h3>{service.title}</h3>

                  </div>

                  <p className="dkservices-description">
                    {service.description}
                  </p>

                  {/* SERVICE FEATURES */}

                  <div className="dkservices-features">

                    {service.features.map((feature) => (
                      <span key={feature}>
                        <i className="fas fa-check-circle" />
                        {feature}
                      </span>
                    ))}

                  </div>

                </div>

                {/* CARD BOTTOM */}

                <div className="dkservices-card-bottom">

                  <div className="dkservices-explore">
                    Explore Service
                    <small>Travel with DK Tours & Travels</small>
                  </div>

                  <div className="dkservices-arrow">
                    <i className="fas fa-arrow-right" />
                  </div>

                </div>

              </Link>

            </div>
          ))}

        </div>

        {/* BOTTOM INFORMATION STRIP */}

        <div className="dkservices-travel-strip">

          <div className="dkservices-strip-item">
            <div className="dkservices-strip-icon">
              <i className="fas fa-car" />
            </div>
            <div>
              <h4>Multiple Vehicle Options</h4>
              <p>Sedan, SUV, MUV & Group Vehicles</p>
            </div>
          </div>

          <div className="dkservices-strip-item">
            <div className="dkservices-strip-icon">
              <i className="fas fa-map-marked-alt" />
            </div>
            <div>
              <h4>Flexible Travel Plans</h4>
              <p>One Way, Round Trip & Outstation</p>
            </div>
          </div>

          <div className="dkservices-strip-item">
            <div className="dkservices-strip-icon">
              <i className="fas fa-headset" />
            </div>
            <div>
              <h4>Booking Assistance</h4>
              <a href="tel:+917498222026">
                +91 7498222026
              </a>
            </div>
          </div>

        </div>

      </div>
    </section>
  </>
  );
};

export default Services;
