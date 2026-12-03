
import React from "react";
import "./DestinationSection.css";
const DestinationSection = () => {
  const destinations = [
    {
      id: 1,
      image: "/images/lonavala.jpg",
      name: "Lonavala",
      tours: 7,
      delay: "0s",
    },
    {
      id: 2,
      image: "/images/pune.webp",
      name: "Pune",
      tours: 7,
      delay: "0.1s",
    },
    {
      id: 3,
      image: "/images/mumbai.jpg",
      name: "Mumbai",
      tours: 7,
      delay: "0.2s",
    },
       {
      id: 3,
      image: "/images/kolhapur.webp",
      name: "Kolhapur",
      tours: 7,
      delay: "0.2s",
    },
  ];

  return (
    <section className="destination-section-two bottom-padding1">
      <div className="destination-area-two position-relative">
        <div className="container">

          {/* Section Title */}
          <div className="row justify-content-center">
            <div className="col-xl-7 col-lg-7">
              <div className="section-title text-center mx-430 mx-auto position-relative">
                <span className="highlights">Destination List</span>

                <h4 className="title">
                  We Provide Top Tourist Destinations
                </h4>
              </div>
            </div>
          </div>

          {/* Destination Cards */}
          <div className="row g-4">
            {destinations.map((item) => (
              <div
                className="col-xl-3 col-lg-4 col-sm-6"
                key={item.id}
              >
                <a
                  href="/"
                  className="destination-banner-two h-calc wow fadeInUp"
                  data-wow-delay={item.delay}
                >
                  <img src={item.image} alt={item.name} />

                  <div className="destination-content-two">
                    

                    <div className="destination-info-two">
                      <div className="destination-name">
                        <p className="pera">{item.name}</p>
                      </div>

                      <div className="button-section">
                        <div className="arrow">
                          <i className="ri-arrow-right-line"></i>
                        </div>
                      </div>
                    </div>
                  </div>
                </a>
              </div>
            ))}

            {/* Special Offer Card */}
            {/* <div className="col-xl-3 col-lg-4 col-sm-6">
              <div
                className="destination-offer-two h-calc wow fadeInUp"
                data-wow-delay="0.3s"
              >
                <div className="destination-content-offer">
                  <span className="highlights">20% off</span>

                  <h4 className="title">
                    The Best For Less
                  </h4>

                  <a
                    href="payment.html"
                    className="btn-secondary-sm"
                  >
                    Booking Now
                  </a>
                </div>
              </div>
            </div> */}
          </div>

        </div>
      </div>
    </section>
  );
};

export default DestinationSection;
