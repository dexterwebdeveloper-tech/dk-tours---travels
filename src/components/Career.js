
import React, { useState, useRef } from "react";
import "./Career.css";

const WHATSAPP_NUMBER = "917498222026";

const contact = {
  name: "DK Tours & Travelss",
  phone: "+91 7498222026",
  phoneLink: "tel:+917498222026",
  email: "booking@dktourstravels.com",
  website: "https://www.punetaxiservices.com/",
  address:
    "Anurag Complex, Pune Solapur Road, Gulmohar Park Kamte Vasti, Loni Kalbhor Toll Naka, Haveli, Pune - 412307, Maharashtra, India.",
};

const initialFormData = {
  fullname: "",
  phone: "",
  email: "",
  position: "",
  experience: "",
  location: "",
  license: "",
  message: "",
};

const openings = [
  {
    icon: "fas fa-car-side",
    title: "Cab & Tourist Drivers",
    position: "Driver",
    description:
      "Professional drivers can share their profiles for potential local taxi, airport transfer, outstation cab, sedan, SUV, Innova Crysta, and passenger transportation opportunities.",
    category: "TRANSPORT OPERATIONS",
  },
  {
    icon: "fas fa-route",
    title: "Travel Operations Executive",
    position: "Operations Executive",
    description:
      "Explore opportunities involving taxi scheduling, vehicle allocation, driver coordination, airport transfers, and outstation travel management.",
    category: "OPERATIONS TEAM",
  },
  {
    icon: "fas fa-headset",
    title: "Booking & Customer Support",
    position: "Customer Support",
    description:
      "Share your interest in handling customer enquiries, taxi reservations, travel quotations, booking confirmations, and passenger assistance.",
    category: "CUSTOMER SERVICES",
  },
  {
    icon: "fas fa-handshake",
    title: "Vehicle & Fleet Partners",
    position: "Fleet Partner",
    description:
      "Vehicle owners, independent cab operators, and transportation service providers can submit partnership enquiries to DK Tours & Travelss.",
    category: "BUSINESS PARTNERSHIPS",
  },
  {
    icon: "fas fa-laptop",
    title: "Marketing & Digital Support",
    position: "Digital Marketing",
    description:
      "Explore opportunities in digital marketing, online taxi promotions, customer engagement, social media management, and website support.",
    category: "DIGITAL OPERATIONS",
  },
];

const positions = [
  "Driver",
  "Operations Executive",
  "Customer Support",
  "Fleet Partner",
  "Digital Marketing",
  "Other Opportunity",
];

const experienceOptions = [
  "Fresher",
  "Less than 1 Year",
  "1-2 Years",
  "3-5 Years",
  "5-10 Years",
  "10+ Years",
];

const licenseOptions = [
  "Valid LMV Driving Licence",
  "Commercial Driving Licence",
  "Heavy Vehicle Licence",
  "No Driving Licence",
  "Not Applicable",
];

export default function Career() {
  const [formData, setFormData] = useState(initialFormData);
  const [errorMessage, setErrorMessage] = useState("");

  const formRef = useRef(null);

  /* HANDLE FORM INPUT */

  const handleChange = (e) => {
    const { name, value } = e.target;

    const updatedValue =
      name === "phone"
        ? value.replace(/\D/g, "").slice(0, 10)
        : value;

    setFormData((prev) => ({
      ...prev,
      [name]: updatedValue,

      ...(name === "position" && value !== "Driver"
        ? { license: "" }
        : {}),
    }));

    setErrorMessage("");
  };

  /* SELECT CAREER POSITION */

  const handleApply = (position) => {
    setFormData((prev) => ({
      ...prev,
      position,
      license: position === "Driver" ? prev.license : "",
    }));

    setErrorMessage("");

    formRef.current?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  /* WHATSAPP APPLICATION */

  const handleSubmit = (e) => {
    e.preventDefault();

    const phone = formData.phone.replace(/\D/g, "");

    if (!formData.fullname.trim()) {
      setErrorMessage("Please enter your full name.");
      return;
    }

    if (!/^[6-9]\d{9}$/.test(phone)) {
      setErrorMessage(
        "Please enter a valid 10-digit Indian mobile number."
      );
      return;
    }

    if (!formData.position) {
      setErrorMessage("Please select your preferred position.");
      return;
    }

    if (!formData.experience) {
      setErrorMessage("Please select your work experience.");
      return;
    }

    if (!formData.location.trim()) {
      setErrorMessage("Please enter your current location.");
      return;
    }

    if (
      formData.position === "Driver" &&
      !formData.license
    ) {
      setErrorMessage(
        "Please select your driving licence status."
      );
      return;
    }

    setErrorMessage("");

    const message = [
      "🚘 *NEW CAREER APPLICATION*",
      "*DK Tours & TravelsS*",
      "",
      "👤 *APPLICANT INFORMATION*",
      `Full Name: ${formData.fullname.trim()}`,
      `Mobile Number: +91 ${phone}`,
      `Email: ${formData.email.trim() || "Not Provided"}`,
      `Current Location: ${formData.location.trim()}`,
      "",
      "💼 *CAREER DETAILS*",
      `Applying For: ${formData.position}`,
      `Work Experience: ${formData.experience}`,
      `Driving Licence: ${
        formData.position === "Driver"
          ? formData.license
          : "Not Applicable"
      }`,
      "",
      "📝 *SKILLS & ADDITIONAL INFORMATION*",
      formData.message.trim() || "Not Provided",
      "",
      "I am interested in career or business partnership opportunities with DK Tours & Travelss.",
      "",
      "Please review my application and contact me if a suitable opportunity is available.",
      "",
      "Thank you!",
    ].join("\n");

    window.location.href =
      `https://wa.me/${WHATSAPP_NUMBER}?text=` +
      encodeURIComponent(message);
  };

  return (
    <main className="pc-career-page">

      {/* HERO SECTION */}
  <section className="page-header">
        <div
          className="page-header__bg"
          style={{
            backgroundImage:
              "url(/images/backgrounds/page-header-bg.jpg)",
          }}
        ></div>

        <div className="container">
          <div className="page-header__inner">
            <h3>Career</h3>
          </div>
        </div>
      </section>

   

      {/* CAREER OPENINGS */}
      <section
        className="pc-career-openings"
        id="pc-career-openings"
      >
        <div className="pc-career-container">

          <div className="pc-career-section-heading">

            <span>BUILD YOUR CAREER WITH US</span>

            <h2>
              Career & <em>Partnership Opportunities</em>
            </h2>

            <p>
              Choose the category that matches your
              skills, experience, and professional
              interests. Share your profile with
              DK Tours & Travelss for consideration.
            </p>

          </div>

          <div className="row g-3">

            {openings.map((job) => (
              <div
                className="col-12 col-md-4"
                key={job.position}
              >

                <article className="pc-career-job-card">

                  <div className="pc-career-job-top">

                    <div className="pc-career-job-icon">

                      <i
                        className={job.icon}
                        aria-hidden="true"
                      />

                    </div>

                    <span className="pc-career-job-arrow">

                      <i
                        className="fas fa-arrow-up"
                        aria-hidden="true"
                      />

                    </span>

                  </div>

                  <span className="pc-career-job-category">
                    {job.category}
                  </span>

                  <h3>{job.title}</h3>

                  <p>{job.description}</p>

                  <button
                    type="button"
                    className="pc-career-job-btn"
                    onClick={() => handleApply(job.position)}
                  >
                    Apply Now

                    <i
                      className="fas fa-arrow-right"
                      aria-hidden="true"
                    />

                  </button>

                </article>

              </div>
            ))}

          </div>

          <p className="pc-career-openings-note">

            <i
              className="fas fa-info-circle"
              aria-hidden="true"
            />

            These are general career and partnership
            enquiry categories, not confirmed job
            vacancies. Opportunities depend on actual
            business requirements and availability.

          </p>

        </div>
      </section>

      {/* CAREER APPLICATION SECTION */}
      <section
        className="pc-career-application"
        id="career-application"
        ref={formRef}
      >
        <div className="pc-career-container">

          <div className="pc-career-application-grid">

            {/* LEFT INFORMATION */}
            <div className="pc-career-info">

              <span className="pc-career-info-label">
                JOIN THE DK Tours & TravelsS NETWORK
              </span>

              <h2>
                Turn Your Skills Into
                <span> New Opportunities.</span>
              </h2>

              <p className="pc-career-info-description">
                Whether you are an experienced cab driver,
                travel operations professional, customer
                support executive, digital marketing
                professional, or vehicle owner, Pune Taxi
                Services welcomes your career and business
                partnership enquiries.
              </p>

              {/* CAREER BENEFITS */}
              <div className="pc-career-benefits">

                <div className="pc-career-benefit">

                  <span className="pc-career-benefit-icon">
                    <i
                      className="fas fa-briefcase"
                      aria-hidden="true"
                    />
                  </span>

                  <div>

                    <h4>Multiple Career Categories</h4>

                    <p>
                      Explore driving, travel operations,
                      customer support, and digital
                      marketing opportunities.
                    </p>

                  </div>

                </div>

                <div className="pc-career-benefit">

                  <span className="pc-career-benefit-icon">
                    <i
                      className="fas fa-car-side"
                      aria-hidden="true"
                    />
                  </span>

                  <div>

                    <h4>Passenger Transportation Industry</h4>

                    <p>
                      Share your experience in local taxi
                      services, airport transfers, corporate
                      travel, and outstation transportation.
                    </p>

                  </div>

                </div>

                <div className="pc-career-benefit">

                  <span className="pc-career-benefit-icon">
                    <i
                      className="fas fa-handshake"
                      aria-hidden="true"
                    />
                  </span>

                  <div>

                    <h4>Fleet & Business Partnerships</h4>

                    <p>
                      Vehicle owners and transport operators
                      can introduce their business profiles
                      for potential fleet partnerships.
                    </p>

                  </div>

                </div>

              </div>

              {/* CONTACT INFORMATION */}
              <div className="pc-career-contact-box">

                <span>CONTACT DK Tours & TravelsS</span>

                <a href={contact.phoneLink}>

                  <i
                    className="fas fa-phone-alt"
                    aria-hidden="true"
                  />

                  {contact.phone}

                </a>

                <a href={`mailto:${contact.email}`}>

                  <i
                    className="fas fa-envelope"
                    aria-hidden="true"
                  />

                  {contact.email}

                </a>

                <a
                  href={contact.website}
                  target="_blank"
                  rel="noopener noreferrer"
                >

                  <i
                    className="fas fa-globe"
                    aria-hidden="true"
                  />

                  www.punetaxiservices.com

                </a>

              </div>

              {/* OFFICE ADDRESS */}
              <div className="pc-career-office">

                <i
                  className="fas fa-map-marker-alt"
                  aria-hidden="true"
                />

                <p>

                  <strong>{contact.name}</strong>

                  {contact.address}

                </p>

              </div>

            </div>

            {/* RIGHT APPLICATION FORM */}
            <div className="pc-career-form-panel">

              <div className="pc-career-form-heading">

                <span>CAREER APPLICATION</span>

                <h2>Tell Us About Yourself</h2>

                <p>
                  Fill in your details and send your
                  career or partnership application
                  directly through WhatsApp.
                </p>

              </div>

              <form onSubmit={handleSubmit}>

                <div className="row g-3">

                  {/* FULL NAME */}
                  <div className="col-12 col-md-6">

                    <div className="pc-career-field">

                      <label htmlFor="pc-fullname">
                        Full Name *
                      </label>

                      <input
                        id="pc-fullname"
                        type="text"
                        name="fullname"
                        placeholder="Enter your full name"
                        value={formData.fullname}
                        onChange={handleChange}
                        autoComplete="name"
                        maxLength={100}
                        required
                      />

                    </div>

                  </div>

                  {/* MOBILE NUMBER */}
                  <div className="col-12 col-md-6">

                    <div className="pc-career-field">

                      <label htmlFor="pc-phone">
                        Mobile Number *
                      </label>

                      <input
                        id="pc-phone"
                        type="tel"
                        name="phone"
                        placeholder="10-digit mobile number"
                        value={formData.phone}
                        onChange={handleChange}
                        inputMode="numeric"
                        pattern="[6-9][0-9]{9}"
                        maxLength={10}
                        autoComplete="tel-national"
                        title="Enter a valid 10-digit Indian mobile number"
                        required
                      />

                    </div>

                  </div>

                  {/* EMAIL ADDRESS */}
                  <div className="col-12 col-md-6">

                    <div className="pc-career-field">

                      <label htmlFor="pc-email">
                        Email Address
                      </label>

                      <input
                        id="pc-email"
                        type="email"
                        name="email"
                        placeholder="Enter your email address"
                        value={formData.email}
                        onChange={handleChange}
                        autoComplete="email"
                        maxLength={150}
                      />

                    </div>

                  </div>

                  {/* POSITION */}
                  <div className="col-12 col-md-6">

                    <div className="pc-career-field">

                      <label htmlFor="pc-position">
                        Applying For *
                      </label>

                      <select
                        id="pc-position"
                        name="position"
                        value={formData.position}
                        onChange={handleChange}
                        required
                      >

                        <option value="">
                          Select Position
                        </option>

                        {positions.map((position) => (
                          <option
                            key={position}
                            value={position}
                          >
                            {position}
                          </option>
                        ))}

                      </select>

                    </div>

                  </div>

                  {/* EXPERIENCE */}
                  <div className="col-12 col-md-6">

                    <div className="pc-career-field">

                      <label htmlFor="pc-experience">
                        Work Experience *
                      </label>

                      <select
                        id="pc-experience"
                        name="experience"
                        value={formData.experience}
                        onChange={handleChange}
                        required
                      >

                        <option value="">
                          Select Experience
                        </option>

                        {experienceOptions.map((item) => (
                          <option
                            key={item}
                            value={item}
                          >
                            {item}
                          </option>
                        ))}

                      </select>

                    </div>

                  </div>

                  {/* CURRENT LOCATION */}
                  <div className="col-12 col-md-6">

                    <div className="pc-career-field">

                      <label htmlFor="pc-location">
                        Current Location *
                      </label>

                      <input
                        id="pc-location"
                        type="text"
                        name="location"
                        placeholder="e.g. Loni Kalbhor, Pune"
                        value={formData.location}
                        onChange={handleChange}
                        maxLength={150}
                        required
                      />

                    </div>

                  </div>

                  {/* DRIVING LICENCE */}
                  {formData.position === "Driver" && (
                    <div className="col-12">

                      <div className="pc-career-field">

                        <label htmlFor="pc-license">
                          Driving Licence Status *
                        </label>

                        <select
                          id="pc-license"
                          name="license"
                          value={formData.license}
                          onChange={handleChange}
                          required
                        >

                          <option value="">
                            Select Driving Licence Status
                          </option>

                          {licenseOptions.map((item) => (
                            <option
                              key={item}
                              value={item}
                            >
                              {item}
                            </option>
                          ))}

                        </select>

                      </div>

                    </div>
                  )}

                  {/* ADDITIONAL INFORMATION */}
                  <div className="col-12">

                    <div className="pc-career-field">

                      <label htmlFor="pc-message">
                        Skills & Additional Information
                      </label>

                      <textarea
                        id="pc-message"
                        name="message"
                        rows={5}
                        placeholder="Tell us about your professional experience, driving skills, previous work, or fleet partnership enquiry..."
                        value={formData.message}
                        onChange={handleChange}
                        maxLength={2000}
                      />

                    </div>

                  </div>

                  {/* ERROR MESSAGE */}
                  {errorMessage && (
                    <div className="col-12">

                      <div
                        className="pc-career-error"
                        role="alert"
                      >

                        <i
                          className="fas fa-exclamation-circle"
                          aria-hidden="true"
                        />

                        {errorMessage}

                      </div>

                    </div>
                  )}

                  {/* SUBMIT BUTTON */}
                  <div className="col-12">

                    <button
                      type="submit"
                      className="pc-career-submit"
                    >

                      <i
                        className="fab fa-whatsapp"
                        aria-hidden="true"
                      />

                      Send Application on WhatsApp

                      <i
                        className="fas fa-arrow-right"
                        aria-hidden="true"
                      />

                    </button>

                    <p className="pc-career-form-note">

                      <i
                        className="fas fa-info-circle"
                        aria-hidden="true"
                      />

                      WhatsApp will open with your
                      application details. Review the
                      message and press Send to submit
                      your application to Pune Taxi
                      Services.

                    </p>

                  </div>

                </div>

              </form>

            </div>

          </div>

        </div>
      </section>

    </main>
  );
}
