
import React, { useState } from "react";
import "./AboutArea.css";

const AboutArea = () => {
  const [adults, setAdults] = useState(1);
  const [children, setChildren] = useState(0);

  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    pickup: "",
    drop: "",
    pickupDate: "",
    returnDate: "",
    tripType: "One Way Trip",
    vehicle: "",
  });

  const totalGuests = adults + children;

  const today = new Date();

  const minDate = `${today.getFullYear()}-${String(
    today.getMonth() + 1
  ).padStart(2, "0")}-${String(today.getDate()).padStart(2, "0")}`;

  const bookingBenefits = [
    "Professional & Experienced Drivers",
    "Clean & Well-Maintained Vehicles",
    "Flexible Cab Booking Options",
    "Affordable Travel Solutions",
  ];

  const tripTypes = [
    "One Way Trip",
    "Round Trip",
    "Local Rental",
    "Airport Transfer",
    "Corporate Travel",
    "Tour Package",
  ];

  const vehicleGroups = [
    {
      category: "Sedan",
      vehicles: ["Swift Dzire"],
    },
    {
      category: "SUV / MUV",
      vehicles: [
        "Maruti Suzuki Ertiga",
        "Toyota Rumion",
        "Kia Carens",
        "Toyota Innova",
      ],
    },
    {
      category: "Premium Vehicles",
      vehicles: ["Toyota Innova Crysta"],
    },
    {
      category: "Group Vehicles",
      vehicles: [
        "Tempo Traveller",
        "Force Urbania",
        "Mini Bus",
      ],
    },
  ];

  /* =========================================
     HANDLE FORM INPUTS
  ========================================= */

  const handleChange = (e) => {
    const { name, value } = e.target;

    const updatedValue =
      name === "phone"
        ? value.replace(/\D/g, "").slice(0, 10)
        : value;

    setFormData((prev) => ({
      ...prev,
      [name]: updatedValue,

      ...(name === "tripType" && value !== "Round Trip"
        ? { returnDate: "" }
        : {}),

      ...(name === "pickupDate" &&
      prev.returnDate &&
      prev.returnDate < value
        ? { returnDate: "" }
        : {}),
    }));
  };

  /* =========================================
     PASSENGER INCREMENT
  ========================================= */

  const handleIncrement = (type) => {
    if (type === "adults") {
      setAdults((prev) => prev + 1);
    } else {
      setChildren((prev) => prev + 1);
    }
  };

  /* =========================================
     PASSENGER DECREMENT
  ========================================= */

  const handleDecrement = (type) => {
    if (type === "adults") {
      setAdults((prev) => Math.max(1, prev - 1));
    } else {
      setChildren((prev) => Math.max(0, prev - 1));
    }
  };

  /* =========================================
     FORMAT TRAVEL DATE
  ========================================= */

  const formatDate = (date) => {
    if (!date) return "Not Applicable";

    const [year, month, day] = date.split("-");

    return `${day}/${month}/${year}`;
  };

  /* =========================================
     WHATSAPP BOOKING SUBMISSION
  ========================================= */

  const handleSubmit = (e) => {
    e.preventDefault();

    if (
      !formData.name.trim() ||
      !formData.pickup.trim() ||
      !formData.drop.trim()
    ) {
      alert("Please enter valid customer and journey details.");
      return;
    }

    if (!/^[6-9]\d{9}$/.test(formData.phone)) {
      alert("Please enter a valid 10-digit mobile number.");
      return;
    }

    if (!formData.pickupDate || formData.pickupDate < minDate) {
      alert("Please select a valid pickup date.");
      return;
    }

    if (
      formData.tripType === "Round Trip" &&
      (!formData.returnDate ||
        formData.returnDate < formData.pickupDate)
    ) {
      alert("Please select a valid return date.");
      return;
    }

    const message = `*DK TOURS & TRAVELS*
*NEW CAB BOOKING ENQUIRY*

Hello DK Tours & Travels,

I would like to enquire about a cab booking.

*CUSTOMER DETAILS*

Full Name: ${formData.name.trim()}
Mobile Number: ${formData.phone}

*JOURNEY DETAILS*

Pickup Location: ${formData.pickup.trim()}
Drop Location: ${formData.drop.trim()}
Trip Type: ${formData.tripType}
Pickup Date: ${formatDate(formData.pickupDate)}
Return Date: ${formatDate(formData.returnDate)}
Preferred Vehicle: ${formData.vehicle}

*PASSENGER DETAILS*

Adults: ${adults}
Children: ${children}
Total Passengers: ${totalGuests}

Please share vehicle availability and booking charges.

Thank you.`;

    const whatsappURL = `https://wa.me/917498222026?text=${encodeURIComponent(
      message
    )}`;

    window.open(
      whatsappURL,
      "_blank",
      "noopener,noreferrer"
    );
  };

  return (
    <section className="about-area bottom-padding1 position-relative dk-booking-area">
      <div className="container">

        <div className="row g-4 align-items-stretch">

          {/* =========================================
              LEFT SIDE BOOKING INFORMATION
          ========================================= */}

          <div className="col-xl-5 col-lg-5 col-12">

            <div className="section-title mx-430 mb-30 dk-booking-info">

              <span className="highlights">
                <i className="ri-road-map-line"></i>
                Your Journey Starts Here
              </span>

              <h4 className="title">
                Book Your Cab With
                <span> DK Tours & Travels</span>
              </h4>

              <span className="dk-booking-line"></span>

              <p className="pera">
                Comfortable and convenient cab services for
                Mumbai outstation trips, airport transfers,
                family tours and corporate travel.
              </p>

              {/* BOOKING BENEFITS */}

              <div className="dk-booking-benefits">

                {bookingBenefits.map((item, index) => (

                  <div
                    className="dk-booking-benefit"
                    key={index}
                  >
                    <i className="ri-checkbox-circle-fill"></i>

                    <span>{item}</span>
                  </div>

                ))}

              </div>

              {/* PHONE CONTACT */}

              <div className="about-imp-link">

                <div className="icon">
                  <i className="ri-phone-fill"></i>
                </div>

                <div className="content">

                  <p className="pera">
                    Call For Cab Booking
                  </p>

                  <h4 className="title">

                    <a href="tel:+917498222026">
                      +91 7498222026
                    </a>

                  </h4>

                </div>

              </div>

              {/* WHATSAPP CONTACT */}

              <div className="about-imp-link dk-whatsapp-contact">

                <div className="icon">
                  <i className="ri-whatsapp-line"></i>
                </div>

                <div className="content">

                  <p className="pera">
                    Quick Travel Assistance
                  </p>

                  <h4 className="title">

                    <a
                      href="https://wa.me/917498222026"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      WhatsApp Booking
                    </a>

                  </h4>

                </div>

              </div>

            </div>

          </div>

          {/* =========================================
              RIGHT SIDE CAB BOOKING FORM
          ========================================= */}

          <div className="col-xl-7 col-lg-7 col-12">

            <div className="available-card">

              {/* BOOKING FORM HEADER */}

              <div className="dk-booking-header">

                <div className="dk-booking-header-icon">
                  <i className="ri-taxi-line"></i>
                </div>

                <div className="dk-booking-header-content">

                  <h4>Cab Booking Enquiry</h4>

                  <p>
                    Enter your journey details to get started.
                  </p>

                </div>

              </div>

              {/* BOOKING FORM */}

              <form onSubmit={handleSubmit}>

                <div className="row g-3 mb-20">

                  {/* FULL NAME */}

                  <div className="col-12 col-md-6">

                    <label htmlFor="booking-name">
                      Full Name
                    </label>

                    <input
                      id="booking-name"
                      type="text"
                      name="name"
                      className="custom-form"
                      placeholder="Enter Your Name"
                      value={formData.name}
                      onChange={handleChange}
                      autoComplete="name"
                      required
                    />

                  </div>

                  {/* MOBILE NUMBER */}

                  <div className="col-12 col-md-6">

                    <label htmlFor="booking-phone">
                      Mobile Number
                    </label>

                    <input
                      id="booking-phone"
                      type="tel"
                      name="phone"
                      className="custom-form"
                      placeholder="Enter Mobile Number"
                      value={formData.phone}
                      onChange={handleChange}
                      pattern="[6-9][0-9]{9}"
                      maxLength={10}
                      inputMode="numeric"
                      autoComplete="tel-national"
                      title="Enter a valid 10-digit Indian mobile number"
                      required
                    />

                  </div>

                  {/* PICKUP LOCATION */}

                  <div className="col-12 col-md-6">

                    <label htmlFor="booking-pickup">
                      Pickup Location
                    </label>

                    <input
                      id="booking-pickup"
                      type="text"
                      name="pickup"
                      className="custom-form"
                      placeholder="Enter Pickup Location"
                      value={formData.pickup}
                      onChange={handleChange}
                      required
                    />

                  </div>

                  {/* DROP LOCATION */}

                  <div className="col-12 col-md-6">

                    <label htmlFor="booking-drop">
                      Drop Location
                    </label>

                    <input
                      id="booking-drop"
                      type="text"
                      name="drop"
                      className="custom-form"
                      placeholder="Enter Drop Location"
                      value={formData.drop}
                      onChange={handleChange}
                      required
                    />

                  </div>

                  {/* TRIP TYPE */}

                  <div className="col-12 col-md-6">

                    <label htmlFor="booking-trip">
                      Trip Type
                    </label>

                    <select
                      id="booking-trip"
                      name="tripType"
                      className="custom-form"
                      value={formData.tripType}
                      onChange={handleChange}
                      required
                    >

                      {tripTypes.map((trip) => (

                        <option key={trip} value={trip}>
                          {trip}
                        </option>

                      ))}

                    </select>

                  </div>

                  {/* SELECT VEHICLE */}

                  <div className="col-12 col-md-6">

                    <label htmlFor="booking-vehicle">
                      Select Vehicle
                    </label>

                    <select
                      id="booking-vehicle"
                      name="vehicle"
                      className="custom-form"
                      value={formData.vehicle}
                      onChange={handleChange}
                      required
                    >

                      <option value="">
                        Choose Vehicle
                      </option>

                      {vehicleGroups.map((group) => (

                        <optgroup
                          key={group.category}
                          label={group.category}
                        >

                          {group.vehicles.map((vehicle) => (

                            <option
                              key={vehicle}
                              value={vehicle}
                            >
                              {vehicle}
                            </option>

                          ))}

                        </optgroup>

                      ))}

                    </select>

                  </div>

                  {/* PICKUP DATE */}

                  <div
                    className={
                      formData.tripType === "Round Trip"
                        ? "col-12 col-md-6"
                        : "col-12"
                    }
                  >

                    <label htmlFor="booking-date">
                      Pickup Date
                    </label>

                    <input
                      id="booking-date"
                      type="date"
                      name="pickupDate"
                      className="custom-form"
                      value={formData.pickupDate}
                      onChange={handleChange}
                      min={minDate}
                      required
                    />

                  </div>

                  {/* RETURN DATE - ROUND TRIP ONLY */}

                  {formData.tripType === "Round Trip" && (

                    <div className="col-12 col-md-6">

                      <label htmlFor="booking-return">
                        Return Date
                      </label>

                      <input
                        id="booking-return"
                        type="date"
                        name="returnDate"
                        className="custom-form"
                        value={formData.returnDate}
                        onChange={handleChange}
                        min={formData.pickupDate || minDate}
                        required
                      />

                    </div>

                  )}

                </div>

                {/* =========================================
                    PASSENGER QUANTITY
                ========================================= */}

                <div className="user-qty-card">

                  <div className="user-quantity">

                    {/* ADULTS */}

                    <div className="user-category">

                      <div className="category-name">

                        <h4 className="title">
                          Adults
                        </h4>

                        <p className="pera">
                          Ages 18+
                        </p>

                      </div>

                      <div className="qty-container">

                        <button
                          type="button"
                          className="qty-btn-minus-two mr-1"
                          onClick={() =>
                            handleDecrement("adults")
                          }
                          disabled={adults === 1}
                          aria-label="Decrease adults"
                        >
                          <i className="ri-subtract-fill"></i>
                        </button>

                        <input
                          type="text"
                          name="adults"
                          value={adults}
                          readOnly
                          className="input-qty-two input-rounded"
                          aria-label="Number of adults"
                        />

                        <button
                          type="button"
                          className="qty-btn-plus-two ml-1"
                          onClick={() =>
                            handleIncrement("adults")
                          }
                          aria-label="Increase adults"
                        >
                          <i className="ri-add-fill"></i>
                        </button>

                      </div>

                    </div>

                    {/* CHILDREN */}

                    <div className="user-category">

                      <div className="category-name">

                        <h4 className="title">
                          Children
                        </h4>

                        <p className="pera">
                          Below 18 Years
                        </p>

                      </div>

                      <div className="qty-container">

                        <button
                          type="button"
                          className="qty-btn-minus-two mr-1"
                          onClick={() =>
                            handleDecrement("children")
                          }
                          disabled={children === 0}
                          aria-label="Decrease children"
                        >
                          <i className="ri-subtract-fill"></i>
                        </button>

                        <input
                          type="text"
                          name="children"
                          value={children}
                          readOnly
                          className="input-qty-two input-rounded"
                          aria-label="Number of children"
                        />

                        <button
                          type="button"
                          className="qty-btn-plus-two ml-1"
                          onClick={() =>
                            handleIncrement("children")
                          }
                          aria-label="Increase children"
                        >
                          <i className="ri-add-fill"></i>
                        </button>

                      </div>

                    </div>

                  </div>

                  {/* TOTAL PASSENGERS */}

                  <div className="count-guest">

                    <h4 className="title">

                      Total Passengers

                      <span
                        className="calc-user"
                        aria-live="polite"
                      >
                        {totalGuests}
                      </span>

                    </h4>

                  </div>

                  {/* WHATSAPP SUBMIT BUTTON */}

                  <div className="mt-30">

                    <button
                      type="submit"
                      className="btn-primary-fill w-100"
                    >

                      <i className="ri-whatsapp-line me-2"></i>

                      Send Booking Enquiry on WhatsApp

                    </button>

                  </div>

                </div>

              </form>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
};

export default AboutArea;
