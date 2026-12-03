
import React from "react";

const PlatformSection = () => {
  return (
    <section className="platform-area platform-area-bg">
      <div className="container">
        <div className="row align-items-end">

          {/* Left Content */}
          <div className="col-lg-8">
            <div className="app-section-padding">

          <div className="hero-caption-one position-relative">

  <span className="highlight">
    Your Trusted Travel Partner
  </span>

  <h4 className="title">
    Explore More With DK Tours & Travels
  </h4>

  <p className="pera">
    Enjoy comfortable and affordable cab services for Mumbai
    outstation trips, airport transfers, corporate travel,
    family vacations and spiritual darshan tours. Book your
    journey with professional drivers and well-maintained
    vehicles.
  </p>

</div>
              {/* Call & WhatsApp Booking */}
              <div className="hero-footer position-relative">

                <a
                  href="tel:+917498222026"
                  className="wow bounceIn"
                  data-wow-delay=".2s"
                  aria-label="Call DK Tours & Travels"
                >
                  <div className="video-player">
                    <i className="ri-phone-fill"></i>
                  </div>
                </a>

                <a
                  href="tel:+917498222026"
                  className="pera position-relative"
                >
                  Book Your Cab: +91 7498222026
                </a>

              </div>

              {/* WhatsApp Booking */}
              <div className="hero-footer position-relative mt-3">

                <a
                  href="https://wa.me/917498222026"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="wow bounceIn"
                  data-wow-delay=".3s"
                  aria-label="Book cab on WhatsApp"
                >
                  <div className="video-player">
                    <i className="ri-whatsapp-line"></i>
                  </div>
                </a>

                <a
                  href="https://wa.me/917498222026"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="pera position-relative"
                >
                  Quick Cab Booking on WhatsApp
                </a>

              </div>

            </div>
          </div>

          {/* Right Promotional Image */}
          <div className="col-lg-4">
            <div
              className="hero-banner d-none d-lg-block wow fadeInUp"
              data-wow-delay="0.2s"
            >
              <img
                src="/images/promotion.png"
                alt="DK Tours & Travels Mumbai Outstation Cab and Car Rental Service"
                loading="lazy"
              />
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default PlatformSection;
