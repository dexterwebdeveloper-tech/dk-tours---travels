
import React, { useState } from "react";
import "./PopularPackages.css";

const PopularPackages = () => {
  const [activeTab, setActiveTab] = useState("All Vehicles");

  const fleetData = [
    {
      id: 1,
      image: "/images/fleet/Swift-Dzire.jpg",
      title: "Swift Dzire",
      category: "Sedan",
      description: "Comfortable Sedan Cab Service",
      travelType: "Local & Outstation Travel",
    },
    {
      id: 2,
      image: "/images/fleet/Ertiga.jpg",
      title: "Maruti Suzuki Ertiga",
      category: "SUV / MUV",
      description: "Spacious Family & Outstation Travel",
      travelType: "Family & Holiday Trips",
    },
    {
      id: 3,
      image: "/images/fleet/Toyota-Rumion.jpg",
      title: "Toyota Rumion",
      category: "SUV / MUV",
      description: "Comfortable Family & Airport Travel",
      travelType: "Airport & Outstation Trips",
    },
    {
      id: 4,
      image: "/images/fleet/kia.jpg",
      title: "Kia Carens",
      category: "SUV / MUV",
      description: "Premium Family & Corporate Travel",
      travelType: "Business & Family Trips",
    },
    // {
    //   id: 5,
    //   image: "/images/fleet/innova.jpg",
    //   title: "Toyota Innova",
    //   category: "SUV / MUV",
    //   description: "Comfortable Family & Outstation Travel",
    //   travelType: "Long Distance Journeys",
    // },
    {
      id: 6,
      image: "/images/fleet/Innova-Crysta.jpg",
      title: "Toyota Innova Crysta",
      category: "Premium",
      description: "Premium Executive & Family Travel",
      travelType: "Executive & Luxury Travel",
    },
    {
  id: 5,
  image: "/images/fleet/hycross.jpeg",
  title: "Toyota Innova Hycross",
  category: "Premium",
  description: "Premium Comfort & Luxury Family Travel",
  travelType: "Long Distance & Outstation Journeys",
},
    {
      id: 7,
      image: "/images/fleet/Tempo-Traveller.jpg",
      title: "Tempo Traveller",
      category: "Group Vehicles",
      description: "Comfortable Group Transportation",
      travelType: "Group & Pilgrimage Tours",
    },
    {
      id: 8,
      image: "/images/fleet/Urbania-Bus.jpg",
      title: "Force Urbania",
      category: "Group Vehicles",
      description: "Premium Group Travel Experience",
      travelType: "Premium Group Journeys",
    },
    {
      id: 9,
      image: "/images/fleet/Mini-Bus.jpg",
      title: "Mini Bus",
      category: "Group Vehicles",
      description: "Spacious Group & Corporate Transportation",
      travelType: "Events & Group Tours",
    },
  ];

  const tabs = [
    "All Vehicles",
    "Sedan",
    "SUV / MUV",
    "Premium",
    "Group Vehicles",
  ];

  const filteredFleet =
    activeTab === "All Vehicles"
      ? fleetData
      : fleetData.filter(
          (vehicle) => vehicle.category === activeTab
        );

  const getWhatsAppLink = (vehicle) => {
    const message = `Hello DK Tours & Travels,

I would like to book ${vehicle.title}.

Vehicle Category: ${vehicle.category}

Please share availability and booking details.

Thank you.`;

    return `https://wa.me/917498222026?text=${encodeURIComponent(
      message
    )}`;
  };

  return (
    <section className="package-area section-padding2 dk-fleet-area">
      <div className="container">

        {/* SECTION TITLE */}

        <div className="row justify-content-center">
          <div className="col-xl-9 col-lg-10 col-12">

            <div className="section-title mx-auto text-center dk-fleet-heading">

              <span className="highlights">
                <i className="fa-solid fa-car-side"></i>
                Explore Our Premium Fleet
              </span>

              <h2 className="title">
                Choose Your Perfect Ride With
                <span> DK Tours & Travels</span>
              </h2>

              <p className="dk-fleet-subtitle">
                Discover our range of comfortable vehicles for
                Mumbai outstation trips, airport transfers,
                corporate travel, family holidays and group tours.
              </p>

              <span className="dk-fleet-heading-line"></span>

            </div>

          </div>
        </div>

        {/* FLEET CATEGORY FILTER */}

        <ul
          className="nav nav-pills package-pills"
          aria-label="Vehicle Categories"
        >

          {tabs.map((category) => (

            <li
              className="nav-item package-item"
              key={category}
            >

              <button
                type="button"
                className={`nav-link package-nav ${
                  activeTab === category ? "active" : ""
                }`}
                onClick={() => setActiveTab(category)}
                aria-pressed={activeTab === category}
              >

                {category === "All Vehicles" && (
                  <i className="fa-solid fa-car"></i>
                )}

                {category === "Sedan" && (
                  <i className="fa-solid fa-car-side"></i>
                )}

                {category === "SUV / MUV" && (
                  <i className="fa-solid fa-car-rear"></i>
                )}

                {category === "Premium" && (
                  <i className="fa-solid fa-crown"></i>
                )}

                {category === "Group Vehicles" && (
                  <i className="fa-solid fa-bus"></i>
                )}

                {category}

              </button>

            </li>

          ))}

        </ul>

        {/* FLEET VEHICLE CARDS */}

        <div className="tab-content">

          <div className="tab-pane fade show active">

            <div className="row g-4 dk-fleet-grid">

              {filteredFleet.map((vehicle) => (

                <div
                  className="col-12 col-md-4"
                  key={vehicle.id}
                >

                  <article className="package-card">

                    {/* VEHICLE IMAGE */}

                    <div className="package-img imgEffect4">

                      <img
                        src={vehicle.image}
                        alt={`${vehicle.title} on rent in Mumbai - DK Tours & Travels`}
                        loading="lazy"
                      />

                      {/* CATEGORY LABEL */}

                      <div className="image-badge">

                        <p className="pera">
                          {vehicle.category}
                        </p>

                      </div>

                      {/* VEHICLE NUMBER */}

                      <span
                        className="dk-fleet-number"
                        aria-hidden="true"
                      >
                        {String(vehicle.id).padStart(2, "0")}
                      </span>

                    </div>

                    {/* VEHICLE CONTENT */}

                    <div className="package-content">

                      <div className="dk-fleet-brand">
                        <i className="fa-solid fa-car-side"></i>
                        DK Tours & Travels
                      </div>

                      <h4 className="area-name">
                        {vehicle.title}
                      </h4>

                      <span className="dk-fleet-line"></span>

                      <p className="dk-fleet-description">
                        {vehicle.description}
                      </p>

                      {/* SERVICE LOCATION */}

                      <div className="location">

                        <i className="ri-map-pin-line"></i>

                        <div className="name">
                          Mumbai & Navi Mumbai
                        </div>

                      </div>

                      {/* VEHICLE FEATURES */}

                      <div className="packages-person">

                        <div className="count">
                          <i className="ri-user-star-line"></i>
                          <p className="pera">
                            Professional Driver
                          </p>
                        </div>

                        <div className="count">
                          <i className="ri-route-line"></i>
                          <p className="pera">
                            {vehicle.travelType}
                          </p>
                        </div>

                      </div>

                      {/* BOOKING BUTTONS */}

                      <div className="dk-fleet-actions">

                        <a
                          href={getWhatsAppLink(vehicle)}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="dk-fleet-whatsapp"
                          aria-label={`Book ${vehicle.title} on WhatsApp`}
                        >
                          <i className="ri-whatsapp-line"></i>
                          Book Now
                        </a>

                        <a
                          href="tel:+917498222026"
                          className="dk-fleet-call"
                          aria-label={`Call to book ${vehicle.title}`}
                        >
                          <i className="ri-phone-line"></i>
                          Call Now
                        </a>

                      </div>

                    </div>

                  </article>

                </div>

              ))}

            </div>

          </div>

        </div>

        {/* BOTTOM BOOKING BUTTON */}

    

      </div>
    </section>
  );
};

export default PopularPackages;
