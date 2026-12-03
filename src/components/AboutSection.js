
import React from "react";
import VisionMission from "../pages/VisionMission";

const AboutSection = () => {
  return (
    <>
      <section className="vir-breadcrumb-hero">
        <div className="vir-breadcrumb-container">
          <div className="vir-breadcrumb-content">
            <span className="vir-breadcrumb-label">
              DK Tours & Travels
            </span>

            <h1>About Us</h1>
          </div>
        </div>

        <div className="vir-breadcrumb-bottom-line" />
      </section>

      <section className="about-area">
        <div className="container">
          <div className="row g-4">

            {/* About content */}
            <div className="col-xl-5 col-lg-6">
              <div className="section-title mx-430 mb-30 w-md-100">

                <span className="highlights fancy-font font-400">
                  About DK Tours & Travels
                </span>

                <h4 className="title">
                  Your Trusted Travel & Cab Rental Partner
                </h4>

                <p className="pera">
                  Welcome to DK Tours & Travels, your trusted
                  travel partner for comfortable, safe, and
                  convenient transportation services. We provide
                  reliable cab rental and travel solutions for
                  local sightseeing, airport transfers, outstation
                  journeys, business travel, family vacations,
                  pilgrimage tours, weddings, and group travel.
                  Our mission is to make every journey smooth,
                  enjoyable, and memorable with quality service
                  and customer satisfaction.
                </p>

                <p className="pera">
                  At DK Tours & Travels, we offer a wide range
                  of vehicle options to suit your travel needs,
                  including Swift Dzire, Hyundai Aura, Ertiga,
                  Kia Carens, Innova, Innova Crysta, Tempo
                  Traveller, Force Urbania, and buses for
                  group transportation. Whether you need a
                  comfortable city ride, airport pickup and
                  drop, corporate transportation, or an
                  outstation holiday trip, we are committed
                  to providing dependable vehicles, professional
                  service, and a hassle-free travel experience.
                </p>

                {/* Book Your Cab button */}
                <div className="section-button mt-27 d-inline-block">
                  <a
                    href="tel:+917498222026"
                    className="btn-primary-icon-sm radius-20"
                  >
                    <p className="pera mt-0">Book Your Cab</p>
                    <i className="ri-arrow-right-up-line"></i>
                  </a>
                </div>

                {/* Booking information */}
                <div className="about-imp-link mt-40">
                  <div className="icon">
                    <i className="ri-user-line"></i>
                  </div>

                  <div className="content">
                    <p className="pera font-16">
                      <span className="font-700">
                        DK Tours & Travels
                      </span>{" "}
                      – Your reliable travel partner for local
                      cab bookings, airport transfers,
                      outstation taxi services, family tours,
                      corporate travel, and group transportation.
                    </p>
                  </div>
                </div>

              </div>
            </div>

            {/* About image and services */}
            <div className="col-xl-7 col-lg-6">
              <div className="about-count-section about-count-before-bg">

                <div className="banner">
                  <img
                    src="/images/about-banner-three.png"
                    alt="DK Tours & Travels cab rental and travel services"
                  />
                </div>

                <div className="all-count-list">

                  <div className="details">
                    <h4 className="count">Local</h4>
                    <p className="pera">Cab Rental Services</p>
                  </div>

                  <div className="divider"></div>

                  <div className="details">
                    <h4 className="count">Airport</h4>
                    <p className="pera">Pickup & Drop</p>
                  </div>

                  <div className="divider"></div>

                  <div className="details">
                    <h4 className="count">Outstation</h4>
                    <p className="pera">Tours & Bus Rentals</p>
                  </div>

                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      <VisionMission />
    </>
  );
};

export default AboutSection;
