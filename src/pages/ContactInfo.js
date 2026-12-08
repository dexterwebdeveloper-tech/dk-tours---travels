import React from "react";
import "./ContactInfo.css";

const ContactInfo = () => {
//   const phone = [
//   "+91 7498222026",
//   "+91 8169411406",
//   "+91 9405802004",
//   "+91 9022690240"
// ];

  const phone = "+917498222026";
    const email = "booking@dktourstravels.com";

  const whatsapp = "917498222026";
  const website = "https://www.dktourstravels.com/";

  const address =
    "Room 402 04 Floor Wing G Ganga Sagar CHS Plot No 44/45/46 Near Vrujratan Sector 20 .  " +
    "KoparKhairane, Navi Mumbai, Maharashtra - 400709";

  const whatsappMessage = encodeURIComponent(
    "Hello DK Tours & Travels Team, I want to book a cab for my upcoming trip. Please share the vehicle details and travel quotation. Thank you!"
  );

  const whatsappUrl =
    `https://wa.me/${whatsapp}?text=${whatsappMessage}`;

  const mapQuery = encodeURIComponent(address);

  const mapEmbedUrl =
    `https://www.google.com/maps?q=${mapQuery}&output=embed`;

  const directionsUrl =
    `https://www.google.com/maps/dir/?api=1&destination=${mapQuery}`;

  return (
    <>

      {/* BREADCRUMB HERO */}
      <section className="vir-breadcrumb-hero">
        <div className="vir-breadcrumb-container">
          <div className="vir-breadcrumb-content">

            <span className="vir-breadcrumb-label">
              DK TOURS & TRAVELS
            </span>

            <h1>Contact Us</h1>

          </div>
        </div>

        <div className="vir-breadcrumb-bottom-line" />
      </section>

      {/* CONTACT SECTION */}
      <section className="vcontact-section" id="contact">
        <div className="container">

          {/* Section Heading */}
          <div className="vcontact-heading">

            <span className="vcontact-subtitle">
              GET IN TOUCH WITH US
            </span>

            <h2>
              Contact <span>DK Tours & Travels</span>
            </h2>

            <p>
              Looking for local cab bookings, Mumbai airport
              transfers, outstation taxi services, or group
              travel arrangements? Connect with DK Tours &
              Travels in Navi Mumbai for travel quotations,
              vehicle availability, and booking assistance.
            </p>

          </div>

          {/* Three Contact Cards */}
          <div className="row g-4">

            {/* Phone */}
            <div className="col-12 col-md-4">
              <div className="vcontact-card vcontact-blue">

                <div className="vcontact-icon">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    width="28"
                    height="28"
                  >
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2A19.79 19.79 0 0 1 3.09 5.18 2 2 0 0 1 5.08 3h3a2 2 0 0 1 2 1.72c.12.96.35 1.91.69 2.81a2 2 0 0 1-.45 2.11L9.09 10.91a16 16 0 0 0 4 4l1.27-1.23a2 2 0 0 1 2.11-.45c.9.34 1.85.57 2.81.69A2 2 0 0 1 22 16.92Z" />
                  </svg>
                </div>

                <span className="vcontact-card-label">
                  PHONE SUPPORT
                </span>

                <h3>Call Our Booking Team</h3>

                <p>
                  Connect with our team for cab reservations,
                  vehicle availability, and travel enquiries.
                </p>

               <a
  className="vcontact-detail"
  href="tel:+917498222026"
>
  +91 7498222026
</a>

<a
  className="vcontact-detail"
  href="tel:+918169411406"
>
  +91 8169411406
</a>

<a
  className="vcontact-detail"
  href="tel:+919405802004"
>
  +91 9405802004
</a>

<a
  className="vcontact-detail"
  href="tel:+919022690240"
>
  +91 9022690240
</a>

                <a
                  href={`tel:${phone}`}
                  className="vcontact-action"
                >
                  Call Now <span>↗</span>
                </a>

              </div>
            </div>

            {/* WhatsApp */}
            <div className="col-12 col-md-4">
              <div className="vcontact-card vcontact-orange">

                <div className="vcontact-icon">
                  <svg
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    width="28"
                    height="28"
                    aria-hidden="true"
                  >
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.095 3.2 5.076 4.487.709.306 1.262.489 1.694.626.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />

                    <path d="M12.004 0C5.374 0 0 5.373 0 12.002c0 2.12.554 4.19 1.605 6.017L0 24l6.14-1.61a11.96 11.96 0 0 0 5.864 1.495h.005C18.638 23.885 24 18.512 24 11.883 24 5.254 18.638 0 12.004 0zm0 21.87a9.91 9.91 0 0 1-5.046-1.382l-.362-.215-3.643.955.972-3.552-.236-.365a9.88 9.88 0 0 1-1.516-5.309c0-5.514 4.485-10 10.002-10 5.515 0 9.997 4.486 9.997 10s-4.482 9.868-10.168 9.868z" />
                  </svg>
                </div>

                <span className="vcontact-card-label">
                  EMAIL SUPPORT
                </span>

                <h3>Send Us an Email</h3>

                <p>
                  Email us for booking requests, travel quotations and support.
                </p>

                <a
                className="vcontact-detail"
                href={`mailto:${email}`}
              >
                {email}
              </a>

              <a
                href={`mailto:${email}`}
                className="vcontact-action"
              >
                Send Email <span>↗</span>
              </a>

              </div>
            </div>

            {/* Address */}
            <div className="col-12 col-md-4">
              <div className="vcontact-card vcontact-blue">

                <div className="vcontact-icon">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    width="28"
                    height="28"
                  >
                    <path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" />
                    <circle cx="12" cy="10" r="3" />
                  </svg>
                </div>

                <span className="vcontact-card-label">
                  OFFICE LOCATION
                </span>

                <h3>Visit Our Office</h3>

                <p className="vcontact-address">

                  <strong>DK TOURS & TRAVELS</strong>

                  <span>
                    Room 402 04 Floor Wing G Ganga Sagar CHS Plot No 44/45/46 Near Vrujratan
                    Sector 20 KoparKhairane, Navi Mumbai, Maharashtra - 400709.    
                  </span>

                  <span>
               </span>

                

                </p>

                <a
                  href={directionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="vcontact-action"
                >
                  Get Directions <span>↗</span>
                </a>

              </div>
            </div>

          </div>

          {/* Google Map */}
          <div className="vcontact-map-section">

            <div className="vcontact-map-heading">

              <div>

                <span>FIND OUR LOCATION</span>

                <h3>Locate Us on Google Maps</h3>

                <p>
                  Visit DK Tours & Travels at Ganganagar CHS,
                  Kopar Khairane, Navi Mumbai, Maharashtra.
                </p>

              </div>

              <a
                href={directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="vcontact-map-btn"
              >
                Open Google Maps ↗
              </a>

            </div>

            {/* Map Frame */}
            <div className="vcontact-map-frame">

              {/* <iframe
                src={mapEmbedUrl}
                title="DK Tours & Travels Office Location"
                width="100%"
                height="450"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="strict-origin-when-cross-origin"
              /> */}


              <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3769.9684539700684!2d73.0004755!3d19.109039799999998!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xa751cb60a2c63309%3A0x29911a9da8170483!2sDk%20Tours%20%26%20Travels!5e0!3m2!1sen!2sin!4v1796727421827!5m2!1sen!2sin" width="100%" height="100%"  allowfullscreen="" loading="lazy" referrerpolicy="strict-origin-when-cross-origin"></iframe>


            </div>

            {/* Map Footer */}
            <div className="vcontact-map-footer">

              <span>
                📍 Kopar Khairane, Navi Mumbai - 400709
              </span>

              <span>
                <a
                  href={website}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    color: "inherit",
                    textDecoration: "none"
                  }}
                >
                  www.dktourstravels.com
                </a>
              </span>

            </div>

          </div>

        </div>
      </section>

    </>
  );
};

export default ContactInfo;