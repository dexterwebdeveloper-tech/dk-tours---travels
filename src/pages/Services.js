
import React from "react";
import { Link } from "react-router-dom";
import "./Services.css";

const services = [
  {
    id: 1,
    title: "Mumbai Outstation Cabs",
    image: "/images/keyword/1.jpg",
    link: "/mumbai-outstation-cabs",
    category: "Outstation Travel",
    icon: "fas fa-route",
    description:
      "Explore destinations beyond Mumbai with comfortable chauffeur-driven cabs for family vacations, business journeys, weekend getaways and one-way or round-trip travel.",
    features: ["One Way & Round Trip", "Flexible Pickup"],
  },
  {
    id: 2,
    title: "Mumbai to Mahabaleshwar Cab",
    image: "/images/keyword/2.jpg",
    link: "/mumbai-to-mahabaleshwar-cab",
    category: "Hill Station",
    icon: "fas fa-mountain",
    description:
      "Escape to the scenic hills of Mahabaleshwar with convenient cab transportation for strawberry farms, beautiful viewpoints, Panchgani sightseeing and relaxing family holidays.",
    features: ["Weekend Trips", "Hill Station Tours"],
  },
  {
    id: 3,
    title: "Mumbai to Goa Cabs",
    image: "/images/keyword/3.jpg",
    link: "/mumbai-to-goa-cabs",
    category: "Holiday Travel",
    icon: "fas fa-umbrella-beach",
    description:
      "Enjoy a memorable road journey from Mumbai to Goa with spacious vehicles for beach vacations, group outings, coastal sightseeing and comfortable long-distance travel.",
    features: ["Beach Holidays", "Group Travel"],
  },
  {
    id: 4,
    title: "Mumbai to Shirdi Cab",
    image: "/images/keyword/4.jpg",
    link: "/mumbai-to-shirdi-cab",
    category: "Pilgrimage Travel",
    icon: "fas fa-place-of-worship",
    description:
      "Plan a peaceful spiritual journey to Shirdi Sai Baba Temple with doorstep pickup, convenient travel schedules and comfortable transportation for devotees and families.",
    features: ["Sai Baba Darshan", "Family Tours"],
  },
  {
    id: 5,
    title: "Mumbai to Nashik Cab",
    image: "/images/keyword/5.jpg",
    link: "/mumbai-to-nashik-cab",
    category: "Darshan & Sightseeing",
    icon: "fas fa-map-marked-alt",
    description:
      "Discover Nashik's spiritual attractions, Trimbakeshwar Jyotirlinga, Panchavati and surrounding destinations with convenient private cab services from Mumbai.",
    features: ["Temple Visits", "Local Sightseeing"],
  },
  {
    id: 6,
    title: "Mumbai to Kolhapur Cab",
    image: "/images/keyword/6.jpg",
    link: "/mumbai-to-kolhapur-cab",
    category: "Heritage & Darshan",
    icon: "fas fa-gopuram",
    description:
      "Travel comfortably to Kolhapur for Mahalaxmi Temple darshan, heritage attractions, family functions and business commitments with chauffeur-driven outstation vehicles.",
    features: ["Mahalaxmi Darshan", "Outstation Tours"],
  },
  // {
  //   id: 7,
  //   title: "Mumbai to Pune Cab",
  //   image: "/images/keyword/7.jpg",
  //   link: "/mumbai-to-pune-cab",
  //   category: "Intercity Travel",
  //   icon: "fas fa-city",
  //   description:
  //     "Experience convenient Mumbai to Pune cab transportation for corporate meetings, airport connections, personal visits and everyday intercity travel requirements.",
  //   features: ["Corporate Travel", "Doorstep Pickup"],
  // },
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
