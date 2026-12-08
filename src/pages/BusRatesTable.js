
// import React from "react";
// import "./CabRatesTable.css";

// const CabRatesTable = () => {
//  const ratesData = [
//   {
//     vehicle: "Dzire",
//     capacity: "4+1",
//     rate: 13,
//     type: "Sedan",
//     icon: "fa-car-side",
//   },
//   {
//     vehicle: "Ertiga / Rumion",
//     capacity: "6+1",
//     rate: 16,
//     type: "SUV",
//     icon: "fa-car-side",
//   },
//   {
//     vehicle: "Kia Carens",
//     capacity: "6+1",
//     rate: 19,
//     type: "Premium SUV",
//     icon: "fa-car-side",
//   },
//   {
//     vehicle: "Innova Crysta",
//     capacity: "7+1",
//     rate: 22,
//     type: "Premium SUV",
//     icon: "fa-car-side",
//   },
//   {
//     vehicle: "Innova Hycross",
//     capacity: "7+1",
//     rate: 26,
//     type: "Luxury SUV",
//     icon: "fa-car-side",
//   },
//   {
//     vehicle: "Winger",
//     capacity: "9+1 Seater",
//     rate: 25,
//     type: "Group Travel",
//     icon: "fa-shuttle-van",
//   },
//   {
//     vehicle: "Winger",
//     capacity: "12 Seater",
//     rate: 26,
//     type: "Group Travel",
//     icon: "fa-shuttle-van",
//   },
//   {
//     vehicle: "Tempo Traveller",
//     capacity: "17 Seater",
//     rate: 28,
//     type: "Tempo Traveller",
//     icon: "fa-shuttle-van",
//   },
//   {
//     vehicle: "Tempo Traveller",
//     capacity: "20 Seater",
//     rate: 32,
//     type: "Tempo Traveller",
//     icon: "fa-shuttle-van",
//   },
//   {
//     vehicle: "Urbania",
//     capacity: "—",
//     rate: 38,
//     type: "Luxury Traveller",
//     icon: "fa-shuttle-van",
//   },
// ];

// const driverAllowance = 500;
//   const WHATSAPP_NUMBER = "917498222026";
//   const CONTACT_NUMBER = "+91 7498222026";
//   const COMPANY_NAME = "DK Tours & Travels";

//   /* WHATSAPP BOOKING */

//   const handleWhatsAppClick = (vehicle, capacity, rate) => {
//     const message = [
//       `Hello ${COMPANY_NAME},`,
//       "",
//       "I would like to enquire about a cab booking.",
//       "",
//       "*VEHICLE BOOKING DETAILS*",
//       "",
//       `Vehicle: ${vehicle}`,
//       `Seating Capacity: ${capacity}`,
//       `Listed Rate: ₹${rate}/KM`,
//       "Minimum Running: 300 KM per day",
//       "Additional Charges: Toll, Parking & Driver Food",
//       "",
//       "Please share vehicle availability,",
//       "complete charges, and booking details.",
//       "",
//       "Thank you!",
//     ].join("\n");

//     window.open(
//       `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
//         message
//       )}`,
//       "_blank",
//       "noopener,noreferrer"
//     );
//   };

//   return (
//     <section className="pc-rates-section">
//       <div className="container">

//         {/* SECTION HEADING */}

//         <div className="pc-rates-heading">

//           <div className="pc-rates-heading-content">

//             <span className="pc-rates-label">
//               <i className="fas fa-route"></i>
//               DK TOURS & TRAVELS RATE CARD
//             </span>

//             <h2>
//               Cab & Travel <span>Rates</span>
//             </h2>

//             <p>
//               Explore affordable cab rental rates in Mumbai
//               with DK Tours & Travels. Choose from comfortable
//               sedans, SUVs, premium vehicles, Tempo Travellers
//               and Urbania for your outstation trips, family
//               holidays and corporate journeys.
//             </p>

//           </div>

//           <a
//             href={`tel:+${WHATSAPP_NUMBER}`}
//             className="pc-rates-call"
//           >
//             <i className="fas fa-phone-alt"></i>

//             <span>
//               <small>BOOKING HELPLINE</small>
//               {CONTACT_NUMBER}
//             </span>

//           </a>

//         </div>

//         {/* IMPORTANT INFORMATION */}

//         <div className="pc-rates-highlights">

//           <div className="pc-rate-highlight">

//             <div className="pc-highlight-icon">
//               <i className="fas fa-car-side"></i>
//             </div>

//             <div>
//               <span>OUR VEHICLES</span>
//               <strong>AC Cab & Travels</strong>
//             </div>

//           </div>

//           <div className="pc-rate-highlight">

//             <div className="pc-highlight-icon">
//               <i className="fas fa-road"></i>
//             </div>

//             <div>
//               <span>MINIMUM RUNNING</span>
//               <strong>300 KM / Day</strong>
//             </div>

//           </div>

//           <div className="pc-rate-highlight">

//             <div className="pc-highlight-icon">
//               <i className="fas fa-receipt"></i>
//             </div>

//             <div>
//               <span>ADDITIONAL CHARGES</span>
//               <strong>Toll, Parking & Driver Food</strong>
//             </div>

//           </div>

//         </div>

//         {/* RATES TABLE */}

//         <div className="pc-rates-table-wrapper">

//           <div className="pc-rates-table-top">

//             <div>

//               <h3>
//                 <i className="fas fa-list-alt"></i>
//                 Vehicle Rental Price List
//               </h3>

//               <p>
//                 Compare our Mumbai outstation cab rental
//                 rates and select your preferred vehicle
//                 to enquire about availability.
//               </p>

//             </div>

//             <span className="pc-rates-count">
//               {ratesData.length} Vehicle Options
//             </span>

//           </div>

//           <div className="pc-rates-responsive">

//             <table className="pc-rates-table">

//               <thead>

//                 <tr>
//                   <th scope="col">VEHICLE TYPE</th>
//                   <th scope="col">SEATING CAPACITY</th>
//                   <th scope="col">RATE / KM</th>
//                   <th scope="col">MINIMUM / DAY</th>
//                   <th scope="col">EXTRA CHARGES</th>
//                   <th scope="col">BOOKING</th>
//                 </tr>

//               </thead>

//               <tbody>

//                 {ratesData.map((item, index) => (

//                   <tr
//                     key={`${item.vehicle}-${item.capacity}-${index}`}
//                   >

//                     {/* VEHICLE */}

//                     <td data-label="Vehicle">

//                       <div className="pc-vehicle-info">

//                         <div className="pc-vehicle-icon">
//                           <i className={`fas ${item.icon}`}></i>
//                         </div>

//                         <div className="pc-vehicle-text">
//                           <strong>{item.vehicle}</strong>
//                           <span>{item.type}</span>
//                         </div>

//                       </div>

//                     </td>

//                     {/* CAPACITY */}

//                     <td data-label="Capacity">

//                       <span className="pc-capacity">

//                         <i className="fas fa-users"></i>

//                         {item.capacity}

//                       </span>

//                     </td>

//                     {/* PRICE */}

//                     <td data-label="Rate / KM">

//                       <div className="pc-rate-price">

//                         <strong>₹{item.rate}</strong>

//                         <small>/ KM</small>

//                       </div>

//                     </td>

//                     {/* MINIMUM KM */}

//                     <td data-label="Minimum / Day">

//                       <span className="pc-km-badge">

//                         <i className="fas fa-road"></i>

//                         300 KM

//                       </span>

//                     </td>

//                     {/* EXTRA CHARGES */}

//                     <td data-label="Extra Charges">

//                       <div className="pc-extra-charges">

//                         <i className="fas fa-info-circle"></i>

//                         <span>
//                           Toll + Parking
//                           <small>+ Driver Food</small>
//                         </span>

//                       </div>

//                     </td>

//                     {/* BOOKING BUTTON */}

//                     <td data-label="Booking">

//                       <button
//                         type="button"
//                         className="pc-rate-book-btn"
//                         aria-label={`Enquire about ${item.vehicle} ${item.capacity}`}
//                         onClick={() =>
//                           handleWhatsAppClick(
//                             item.vehicle,
//                             item.capacity,
//                             item.rate
//                           )
//                         }
//                       >

//                         <i className="fab fa-whatsapp"></i>

//                         Book Now

//                         <i className="fas fa-arrow-right"></i>

//                       </button>

//                     </td>

//                   </tr>

//                 ))}

//               </tbody>

//             </table>

//           </div>

//           {/* TABLE FOOTER */}

//           <div className="pc-rates-table-footer">

//             <span>

//               <i className="fas fa-shield-alt"></i>

//               Confirm the final fare before booking

//             </span>

//             <a
//               href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
//                 `Hello ${COMPANY_NAME}, please share your latest Mumbai outstation cab rental rate card and vehicle availability.`
//               )}`}
//               target="_blank"
//               rel="noopener noreferrer"
//             >

//               Need Assistance?

//               <i className="fas fa-arrow-right"></i>

//             </a>

//           </div>

//         </div>

//         {/* BOTTOM IMPORTANT NOTE */}

//         <div className="pc-rates-bottom-note">

//           <div className="pc-note-icon">
//             <i className="fas fa-exclamation-circle"></i>
//           </div>

//           <p>
//             <strong>Important Note:</strong> All listed cab
//             rental rates are calculated per kilometer.
//             Minimum running is{" "}
//             <strong>300 KM per day</strong>. Toll, parking,
//             and driver food charges are{" "}
//             <strong>additional</strong>. Please confirm
//             vehicle availability, the complete fare and
//             booking conditions with{" "}
//             <strong>DK Tours & Travels</strong> before
//             starting your journey.
//           </p>

//         </div>

//       </div>
//     </section>
//   );
// };

// export default CabRatesTable;




import React from "react";
import "./CabRatesTable.css";

const CabRatesTable = () => {
  const ratesData = [
    {
      vehicle: "Dzire",
      capacity: "4+1",
      rate: 13,
      type: "Sedan",
      image: "/images/fleet/Swift-Dzire.png",
      icon: "fa-car-side",
    },
    {
      vehicle: "Ertiga / Rumion",
      capacity: "6+1",
      rate: 16,
      type: "SUV",
      image: "/images/fleet/Ertiga.png",
      icon: "fa-car-side",
    },
    {
      vehicle: "Kia Carens",
      capacity: "6+1",
      rate: 19,
      type: "Premium SUV",
      image: "/images/fleet/kia.png",
      icon: "fa-car-side",
    },
    {
      vehicle: "Innova Crysta",
      capacity: "7+1",
      rate: 22,
      type: "Premium SUV",
      image: "/images/fleet/Innova-Crysta.png",
      icon: "fa-car-side",
    },
    {
      vehicle: "Innova Hycross",
      capacity: "7+1",
      rate: 26,
      type: "Luxury SUV",
      image: "/images/fleet/hycross.png",
      icon: "fa-car-side",
    },
    // {
    //   vehicle: "Winger",
    //   capacity: "9+1 Seater",
    //   rate: 25,
    //   type: "Group Travel",
    //   image: "/images/fleet/Winger.png",
    //   icon: "fa-shuttle-van",
    // },
    // {
    //   vehicle: "Winger",
    //   capacity: "12 Seater",
    //   rate: 26,
    //   type: "Group Travel",
    //   image: "/images/fleet/Winger.png",
    //   icon: "fa-shuttle-van",
    // },
    {
      vehicle: "Tempo Traveller",
      capacity: "17 Seater",
      rate: 28,
      type: "Tempo Traveller",
      image: "/images/fleet/Tempo-Traveller.png",
      icon: "fa-shuttle-van",
    },
    {
      vehicle: "Tempo Traveller",
      capacity: "20 Seater",
      rate: 32,
      type: "Tempo Traveller",
      image: "/images/fleet/Tempo-Traveller.png",
      icon: "fa-shuttle-van",
    },
    {
      vehicle: "Urbania",
      capacity: "—",
      rate: 38,
      type: "Luxury Traveller",
      image: "/images/fleet/Urbania-Bus.png",
      icon: "fa-shuttle-van",
    },
  ];

  const WHATSAPP_NUMBER = "917498222026";
  const CONTACT_NUMBER = "+91 7498222026";
  const COMPANY_NAME = "DK Tours & Travels";

  /* ==========================================
     VEHICLE IMAGE FALLBACK
  ========================================== */

  const handleImageError = (event) => {
    const image = event.currentTarget;

    const extensions = ["png", "jpeg", "jpg", "webp"];
    const currentAttempt = Number(image.dataset.attempt || 0);
    const originalPath = image.dataset.original;
    const basePath = originalPath.replace(/\.[^.]+$/, "");

    const nextAttempt = currentAttempt + 1;

    if (nextAttempt < extensions.length) {
      image.dataset.attempt = String(nextAttempt);
      image.src = `${basePath}.${extensions[nextAttempt]}`;
    } else {
      image.style.display = "none";
    }
  };

  /* ==========================================
     WHATSAPP BOOKING
  ========================================== */

  const handleWhatsAppClick = (vehicle, capacity, rate) => {
    const message = [
      `Hello ${COMPANY_NAME},`,
      "",
      "I would like to enquire about a cab booking.",
      "",
      "*VEHICLE BOOKING DETAILS*",
      "",
      `Vehicle: ${vehicle}`,
      `Seating Capacity: ${capacity}`,
      `Listed Rate: ₹${rate}/KM`,
      "Minimum Running: 300 KM per day",
      "Additional Charges: Toll, Parking & Driver Food",
      "",
      "Please share vehicle availability,",
      "complete charges, and booking details.",
      "",
      "Thank you!",
    ].join("\n");

    window.open(
      `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
        message
      )}`,
      "_blank",
      "noopener,noreferrer"
    );
  };

  return (
    <section className="pc-rates-section">
      <div className="container">

        {/* SECTION HEADING */}

        <div className="pc-rates-heading">

          <div className="pc-rates-heading-content">

            <span className="pc-rates-label">
              <i className="fas fa-route"></i>
              DK TOURS & TRAVELS RATE CARD
            </span>

            <h2>
              Cab & Travel <span>Rates</span>
            </h2>

            <p>
              Explore affordable cab rental rates in Mumbai
              with DK Tours & Travels. Choose from comfortable
              sedans, SUVs, premium vehicles, Tempo Travellers
              and Urbania for your outstation trips, family
              holidays and corporate journeys.
            </p>

          </div>

          <a
            href={`tel:+${WHATSAPP_NUMBER}`}
            className="pc-rates-call"
          >
            <i className="fas fa-phone-alt"></i>

            <span>
              <small>BOOKING HELPLINE</small>
              {CONTACT_NUMBER}
            </span>

          </a>

        </div>

        {/* IMPORTANT INFORMATION */}

        <div className="pc-rates-highlights">

          <div className="pc-rate-highlight">

            <div className="pc-highlight-icon">
              <i className="fas fa-car-side"></i>
            </div>

            <div>
              <span>OUR VEHICLES</span>
              <strong>AC Cab & Travels</strong>
            </div>

          </div>

          <div className="pc-rate-highlight">

            <div className="pc-highlight-icon">
              <i className="fas fa-road"></i>
            </div>

            <div>
              <span>MINIMUM RUNNING</span>
              <strong>300 KM / Day</strong>
            </div>

          </div>

          <div className="pc-rate-highlight">

            <div className="pc-highlight-icon">
              <i className="fas fa-receipt"></i>
            </div>

            <div>
              <span>ADDITIONAL CHARGES</span>
              <strong>Toll, Parking & Driver Food</strong>
            </div>

          </div>

        </div>

        {/* RATES TABLE */}

        <div className="pc-rates-table-wrapper">

          <div className="pc-rates-table-top">

            <div>

              <h3>
                <i className="fas fa-list-alt"></i>
                Vehicle Rental Price List
              </h3>

              <p>
                Compare our Mumbai outstation cab rental
                rates and select your preferred vehicle
                to enquire about availability.
              </p>

            </div>

            <span className="pc-rates-count">
              {ratesData.length} Vehicle Options
            </span>

          </div>

          <div className="pc-rates-responsive">

            <table className="pc-rates-table">

              <thead>

                <tr>
                  <th scope="col">VEHICLE TYPE</th>
                  <th scope="col">SEATING CAPACITY</th>
                  <th scope="col">RATE / KM</th>
                  <th scope="col">MINIMUM / DAY</th>
                  <th scope="col">EXTRA CHARGES</th>
                  <th scope="col">BOOKING</th>
                </tr>

              </thead>

              <tbody>

                {ratesData.map((item, index) => (

                  <tr
                    key={`${item.vehicle}-${item.capacity}-${index}`}
                  >

                    {/* VEHICLE IMAGE AND NAME */}

                    <td data-label="Vehicle">

                      <div className="pc-vehicle-info">

                        <div className="pc-vehicle-image">

                          {/* FALLBACK ICON */}

                          <div
                            className="pc-vehicle-fallback"
                            aria-hidden="true"
                          >
                            <i className={`fas ${item.icon}`}></i>
                          </div>

                          {/* ORIGINAL VEHICLE IMAGE */}

                          <img
                            src={item.image}
                            data-original={item.image}
                            data-attempt="0"
                            alt={`${item.vehicle} - DK Tours & Travels`}
                            loading="lazy"
                            onError={handleImageError}
                          />

                        </div>

                        <div className="pc-vehicle-text">

                          <strong>{item.vehicle}</strong>

                          <span>{item.type}</span>

                        </div>

                      </div>

                    </td>

                    {/* CAPACITY */}

                    <td data-label="Capacity">

                      <span className="pc-capacity">

                        <i className="fas fa-users"></i>

                        {item.capacity}

                      </span>

                    </td>

                    {/* PRICE */}

                    <td data-label="Rate / KM">

                      <div className="pc-rate-price">

                        <strong>₹{item.rate}</strong>

                        <small>/ KM</small>

                      </div>

                    </td>

                    {/* MINIMUM KM */}

                    <td data-label="Minimum / Day">

                      <span className="pc-km-badge">

                        <i className="fas fa-road"></i>

                        300 KM

                      </span>

                    </td>

                    {/* EXTRA CHARGES */}

                    <td data-label="Extra Charges">

                      <div className="pc-extra-charges">

                        <i className="fas fa-info-circle"></i>

                        <span>
                          Toll + Parking
                          <small>+ Driver Food</small>
                        </span>

                      </div>

                    </td>

                    {/* BOOKING BUTTON */}

                    <td data-label="Booking">

                      <button
                        type="button"
                        className="pc-rate-book-btn"
                        aria-label={`Enquire about ${item.vehicle} ${item.capacity}`}
                        onClick={() =>
                          handleWhatsAppClick(
                            item.vehicle,
                            item.capacity,
                            item.rate
                          )
                        }
                      >

                        <i className="fab fa-whatsapp"></i>

                        Book Now

                        <i className="fas fa-arrow-right"></i>

                      </button>

                    </td>

                  </tr>

                ))}

              </tbody>

            </table>

          </div>

          {/* TABLE FOOTER */}

          <div className="pc-rates-table-footer">

            <span>

              <i className="fas fa-shield-alt"></i>

              Confirm the final fare before booking

            </span>

            <a
              href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
                `Hello ${COMPANY_NAME}, please share your latest Mumbai outstation cab rental rate card and vehicle availability.`
              )}`}
              target="_blank"
              rel="noopener noreferrer"
            >

              Need Assistance?

              <i className="fas fa-arrow-right"></i>

            </a>

          </div>

        </div>

        {/* BOTTOM IMPORTANT NOTE */}

        <div className="pc-rates-bottom-note">

          <div className="pc-note-icon">

            <i className="fas fa-exclamation-circle"></i>

          </div>

          <p>

            <strong>Important Note:</strong> All listed cab
            rental rates are calculated per kilometer.
            Minimum running is{" "}
            <strong>300 KM per day</strong>. Toll, parking,
            and driver food charges are{" "}
            <strong>additional</strong>. Please confirm
            vehicle availability, the complete fare and
            booking conditions with{" "}
            <strong>DK Tours & Travels</strong> before
            starting your journey.

          </p>

        </div>

      </div>
    </section>
  );
};

export default CabRatesTable;