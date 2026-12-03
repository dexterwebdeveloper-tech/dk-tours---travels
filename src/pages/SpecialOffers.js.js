
import React from "react";

const SpecialOffers = () => {
  const offers = [
    {
      id: 1,
      image: "/images/special-offer.png",
      animation: "fadeInLeft",
      contentClass: "offer-content",
      type: "discount",
      location: "Mahabaleshwar, Maharashtra",
      link: "tour-list.html",
    },
    {
      id: 2,
      image: "/images/offercard-3.png",
      animation: "fadeInRight",
      contentClass: "offer-content-two",
      type: "hotel",
      location: "Lonavala, Maharashtra",
      link: "tour-list.html",
    },
  ];

  return (
    <section className="special-area top-padding">
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-xl-7 col-lg-7">
            <div className="section-title mx-430 mx-auto text-center">
              <span className="highlights fancy-font font-400 text-center">
                Explore Maharashtra
              </span>

              <h4 className="title">
                Special Travel Packages for Your Next Journey
              </h4>
            </div>
          </div>
        </div>

        <div className="row g-4">
          {offers.map((offer) => (
            <div className="col-lg-6 col-md-6" key={offer.id}>
              <a
                href={offer.link}
                className={`offer-banner imgEffect4 wow ${offer.animation}`}
                data-wow-delay="0.0s"
              >
                <img src={offer.image} alt="DK Tours & Travels Maharashtra" />

                {offer.type === "discount" ? (
                  <div className={offer.contentClass}>
                    <p className="highlights-text">
                      Discover Beautiful Destinations
                    </p>

                    <h4 className="title">
                      Maharashtra Tours
                    </h4>

                    <p className="pera">
                        Explore beautiful destinations and enjoy memorable trips with DK Tours & Travels.

                    </p>

                    <div className="location">
                      <i className="ri-map-pin-line"></i>
                      <p className="name">{offer.location}</p>
                    </div>

                    <div className="btn-secondary-sm radius-30">
                      Explore Packages
                    </div>
                  </div>
                ) : (
                  <div className={offer.contentClass}>
                    <h4 className="title">
                      Weekend Getaways
                    </h4>

                    <p className="pera">
                      Enjoy refreshing weekend trips and memorable holidays with your loved ones.
                    </p>

                    <div className="location">
                      <i className="ri-map-pin-line"></i>
                      <p className="name">{offer.location}</p>
                    </div>

                    <div className="btn-secondary-sm radius-30">
                      Plan Your Trip
                    </div>
                  </div>
                )}
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SpecialOffers;
