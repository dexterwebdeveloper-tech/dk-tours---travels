
import React from "react";
import "./NewsSection.css";

const NewsSection = () => {
  const newsArticles = [
    {
      id: 1,
      image: "/images/keyword/9.jpg",
      delay: "0.0s",
      category: "Spiritual Journey",
      title: "Mumbai to Bhimashankar Cab",
      description:
        "Enjoy a comfortable pilgrimage to Bhimashankar Jyotirlinga with DK Tours & Travels. Book a private cab from Mumbai for convenient pickup and a peaceful darshan journey.",
      link: "/mumbai-to-bhimashankar-cab",
      icon: "fa-solid fa-gopuram",
    },
    {
      id: 2,
      image: "/images/keyword/10.jpg",
      delay: "0.1s",
      category: "Devotional Tour",
      title: "Mumbai to Ashtavinayak Cab Service",
      description:
        "Visit the eight sacred Ganpati temples of Maharashtra with DK Tours & Travels. Plan your Ashtavinayak Darshan with comfortable vehicles and flexible travel arrangements.",
      link: "/mumbai-to-ashtavinayak-cab-service",
      icon: "fa-solid fa-route",
    },
    // {
    //   id: 3,
    //   image: "mumbai-to-5-jyotirlinga-cab.webp",
    //   delay: "0.2s",
    //   category: "Pilgrimage Package",
    //   title: "Mumbai to 5 Jyotirlinga Cab",
    //   description:
    //     "Embark on a memorable spiritual journey across Maharashtra with our 5 Jyotirlinga cab service. Enjoy convenient transportation for family and group pilgrimage tours.",
    //   link: "/mumbai-to-5-jyotirlinga-cab",
    //   icon: "fa-solid fa-map-location-dot",
    // },
    {
      id: 4,
      image: "/images/keyword/12.jpg",
      delay: "0.3s",
      category: "Weekend Getaway",
      title: "Mumbai to Lonavala Cab",
      description:
        "Escape the city and explore Lonavala's scenic valleys, waterfalls and beautiful viewpoints. Choose DK Tours & Travels for a relaxing family trip or weekend getaway.",
      link: "/mumbai-to-lonavala-cab",
      icon: "fa-solid fa-mountain-sun",
    },
  ];

  return (
    <section className="news-area section-padding2 dk-news-area">
      <div className="container">

        {/* SECTION TITLE */}

        <div className="row justify-content-center">
          <div className="col-xl-9 col-lg-10 col-md-12">

            <div className="section-title text-center mx-auto position-relative mb-60 dk-news-heading">

              <span className="highlights">
                <i className="fa-solid fa-location-dot"></i>
                Explore Popular Destinations
              </span>

              <h2 className="title">
                Discover Your Next Journey With
                <span> DK Tours & Travels</span>
              </h2>

              <p className="dk-news-subtitle">
                Explore Maharashtra's sacred temples,
                beautiful hill stations and popular tourist
                destinations with our Mumbai outstation
                cab services. Plan your next journey with
                comfortable vehicles and convenient
                travel arrangements.
              </p>

              <span className="dk-heading-line"></span>

            </div>

          </div>
        </div>

        {/* DESTINATION CARDS */}

        <div className="row g-4 dk-news-grid">

          {newsArticles.map((article) => (

            <div
              className="col-xl-4 col-lg-4 col-md-6 col-sm-6 col-12"
              key={article.id}
            >

              <article
                className="news-card-two wow fadeInUp"
                data-wow-delay={article.delay}
              >

                {/* DESTINATION IMAGE */}

                <figure className="news-banner-two imgEffect">

                  <a
                    href={article.link}
                    aria-label={article.title}
                  >
                    <img
                      src={`${article.image}`}
                      alt={article.title}
                      loading="lazy"
                    />
                  </a>

                  {/* CATEGORY BADGE */}

                  <div className="dk-news-category">
                    <i className={article.icon}></i>
                    <span>{article.category}</span>
                  </div>

                  {/* DESTINATION NUMBER */}

                  <span
                    className="dk-news-number"
                    aria-hidden="true"
                  >
                    {String(article.id).padStart(2, "0")}
                  </span>

                </figure>

                {/* DESTINATION CONTENT */}

                <div className="news-content">

                  <div className="heading">
                    <span className="heading-pera">
                      <i className="fa-solid fa-car-side"></i>
                      DK Tours & Travels
                    </span>
                  </div>

                  <h4 className="title">
                    <a href={article.link}>
                      {article.title}
                    </a>
                  </h4>

                  <span className="dk-news-line"></span>

                  <p className="dk-news-description">
                    {article.description}
                  </p>

                  {/* CARD FOOTER */}

                  <div className="news-info">

                    <a
                      href={article.link}
                      className="dk-news-link"
                      aria-label={`Explore ${article.title}`}
                    >

                      <span>Explore Route</span>

                      <span
                        className="dk-news-arrow"
                        aria-hidden="true"
                      >
                        <i className="ri-arrow-right-up-line"></i>
                      </span>

                    </a>

                  </div>

                </div>

              </article>

            </div>

          ))}

        </div>

        {/* BOOKING CTA */}

        <div className="col-12 text-center">

          <div
            className="section-button d-inline-block wow fadeInUp"
            data-wow-delay="0.4s"
          >

            <a
              href="tel:+917498222026"
              className="dk-news-booking"
            >
              <i className="fa-solid fa-phone-volume"></i>

              <span>Book Your Next Journey</span>

              <i className="ri-arrow-right-up-line"></i>
            </a>

          </div>

        </div>

      </div>
    </section>
  );
};

export default NewsSection;
