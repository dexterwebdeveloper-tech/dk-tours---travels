
import React from "react";

const WhySection = () => {
  const whyPoints = [
    {
      id: 1,
      title: "Affordable Cab Rates",
      description:
        "Enjoy budget-friendly cab services with transparent pricing for Mumbai outstation trips, airport transfers and Pan India journeys.",
      icon: "₹",
    },
    {
      id: 2,
      title: "Easy & Quick Booking",
      description:
        "Book your preferred cab with DK Tours & Travels through a simple and convenient online, phone or WhatsApp booking process.",
      icon: "✓",
    },
    {
      id: 3,
      title: "Experienced Drivers",
      description:
        "Travel comfortably with professional drivers and well-maintained vehicles for family vacations, business trips and long-distance journeys.",
      icon: "★",
    },
    {
      id: 4,
      title: "Dedicated Travel Support",
      description:
        "Get reliable booking assistance for Mumbai to Pune, Maharashtra outstation trips, airport transfers and Pan India cab services.",
      icon: "☎",
    },
  ];

  return (
    <section className="why-area">
      <div className="container">

        {/* SECTION HEADING */}
        <div className="row">
          <div className="col-lg-12">
            <div className="border-section-title">
              <h4 className="title">
                Why Choose DK Tours & Travels?
              </h4>
            </div>
          </div>
        </div>

        {/* WHY CHOOSE CARDS */}
        <div className="row">
          {whyPoints.map((item) => (
            <div
              className="col-lg-3 col-md-6 col-sm-12"
              key={item.id}
            >
              <div className="why-points">
                <div className="why-point">

                  <div className="why-icon">
                    <span>{item.icon}</span>
                  </div>

                  <div className="why-content">
                    <h4 className="title line-clamp-1">
                      {item.title}
                    </h4>

                    <p className="pera line-clamp-3">
                      {item.description}
                    </p>
                  </div>

                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default WhySection;
