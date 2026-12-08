
import React from "react";

const AboutSection = () => {
  return (
    <section className="about-area-two about-bg-before section-padding2">
      <div className="container">

        {/* About Content */}
        <div className="row align-items-center position-relative">
          <div className="col-lg-8">
            <div className="section-title mx-526 mb-30">

              <span className="highlights">
                About DK Tours & Travels
              </span>

              <h4 className="title">
                Your Trusted Cab Service & Travel Partner in Mumbai
              </h4>

              <p className="pera">
                DK Tours & Travels offers comfortable and affordable
                cab services in Mumbai, Navi Mumbai and Thane.
                We specialize in outstation cab booking, airport
                transfers, corporate transportation, family tours
                and spiritual darshan packages.
              </p>

              <p className="pera">
                With professional drivers and a diverse fleet of
                Sedan, SUV, Innova Crysta, Tempo Traveller, Force
                Urbania and Mini Bus vehicles, we make every
                journey convenient, comfortable and memorable.
              </p>

            </div>
          </div>

          {/* Discover More Button */}
          {/* <div className="col-lg-4">
            <div className="discover-circle">
<img src="/images/fleet/5.jpeg" className="img-fluid"/>
              <a href="/about-us" className="discover-btn">
                Discover More
                <i className="ri-arrow-right-up-line"></i>
              </a>

            </div>
          </div> */}

          
<div className="col-lg-4">
  <div className="discover-circfle">
    <img
      src="/images/fleet/1.jpeg"
      alt="DK Tours and Travels premium fleet"
      className="discover-img"
    />

    {/* <a href="/about-us" className="discover-btn">
      <span>Discover<br />More</span>
      <i className="ri-arrow-right-up-line"></i>
    </a> */}
  </div>
</div>

        </div>

        {/* About Banner */}
        {/* <div className="about-banner-two">

          <h4 className="watermark-text">
            Your Journey, Our Commitment
          </h4>

          <div className="video-section">

            <div className="hero-bg-video">

              <video
                className="hero-slider-video video-cover radius-30"
                poster="/images/gallery/about-curve-banner.png"
                loop
                autoPlay
                muted
                playsInline
              >
                <source
                  src="/images/videos/travel4.mp4"
                  type="video/mp4"
                />

                Your browser does not support the video tag.
              </video>

            </div>

            <img
              src="/images/gallery/about-curve-banner.png"
              alt="DK Tours & Travels Mumbai Outstation Cab and Car Rental Service"
              loading="lazy"
            />

           
            <a
              href="tel:+917498222026"
              className="d-none d-sm-block"
              aria-label="Book Cab With DK Tours & Travels"
            >
              <div className="video-player">
                <i className="ri-phone-fill"></i>
              </div>
            </a>

          </div>
        </div> */}

      </div>
    </section>
  );
};

export default AboutSection;
