import BusRatesTable from './BusRatesTable';
import './smallkey.css';
import { Helmet } from 'react-helmet';
import FaqSection from './FAQKeyword';
import FleetHighway from './FleetHighway';
import ContactShowcase from './phoneToWhatsApp';
import TestimonialSectionKeyword from './TestimonialSectionKeyword';

function Mumbaicorporatecabservice() {

const cardData = {
  keyword: "Mumbai Corporate Cabs Service",

  headingDescription:
    "DK Tours & Travels offers professional Mumbai Corporate Cabs Service for businesses, IT companies, manufacturing units, corporate offices, and commercial establishments. Our corporate transportation solutions are designed for employee pickup and drop, daily office commutes, executive travel, airport transfers, and business meetings. Choose suitable chauffeur-driven vehicles including Swift Dzire, Hyundai Aura, Ertiga, Kia Carens, and Innova Crysta according to employee strength and transportation requirements. Explore customised monthly rental contracts, scheduled staff transportation, dedicated corporate vehicles, and outstation business travel arrangements. Simplify company transportation planning with flexible booking assistance, suitable vehicle options, and transparent corporate rental quotations.",

  topPlaces: [
    {
      title: "Pune",
      description:
        "Connect Mumbai with Pune's major IT parks, corporate offices, manufacturing establishments, and commercial districts. Dedicated corporate cab arrangements support employee transfers, executive meetings, business conferences, and scheduled transportation between the two commercial centres."
    },
    {
      title: "Nashik",
      description:
        "Arrange convenient business transportation to Nashik's industrial estates, manufacturing facilities, commercial establishments, and corporate offices. Private corporate cab packages support factory inspections, management visits, employee travel, and scheduled business appointments."
    },
    {
      title: "Surat",
      description:
        "Travel to Surat for business meetings, textile industry appointments, diamond trading activities, and commercial visits. Chauffeur-driven corporate transportation provides flexible options for executives, business delegations, client meetings, and extended professional journeys."
    },
    {
      title: "Ahmedabad",
      description:
        "Plan professional journeys to Ahmedabad's business districts, industrial zones, corporate establishments, and manufacturing centres. Customised corporate cab arrangements support executive travel, industry visits, employee transportation, and scheduled intercity business meetings."
    },
    {
      title: "Vadodara",
      description:
        "Connect Mumbai with Vadodara's industrial establishments, engineering companies, manufacturing facilities, and commercial centres. Dedicated business travel transportation supports corporate appointments, project inspections, management visits, and professional group journeys."
    },
    {
      title: "Aurangabad",
      description:
        "Organise corporate transportation to Chhatrapati Sambhajinagar's industrial areas, manufacturing facilities, and commercial establishments. Private cab packages suit factory visits, supplier meetings, business conferences, and scheduled executive travel."
    },
    {
      title: "Goa",
      description:
        "Arrange comfortable corporate journeys to Goa for business conferences, company retreats, employee outings, and professional events. Customised transportation supports management teams, employee groups, resort transfers, and extended corporate travel itineraries."
    },
    {
      title: "Indore",
      description:
        "Reach Indore's commercial establishments, industrial areas, and business centres with dedicated intercity corporate transportation. Suitable cab arrangements support executive meetings, industrial inspections, supplier visits, and scheduled company travel."
    },
    {
      title: "Kolhapur",
      description:
        "Connect Mumbai with Kolhapur's manufacturing industries, engineering establishments, commercial districts, and business destinations. Private corporate transportation supports factory visits, vendor meetings, professional appointments, and employee group travel."
    },
    {
      title: "Hyderabad",
      description:
        "Plan long-distance corporate journeys to Hyderabad's technology parks, IT companies, commercial establishments, and business centres. Chauffeur-driven cab packages support executive travel, corporate meetings, project visits, and extended professional transportation."
    }
  ],

  services: [
    {
      name: "Mumbai Corporate Cab Service",
      description:
        "DK Tours & Travels provides Mumbai corporate cab service for businesses requiring organised employee transportation and professional travel arrangements. Explore customised vehicle rentals for daily office commutes, executive appointments, corporate events, airport transfers, and scheduled company journeys."
    },
    {
      name: "Corporate Taxi Service in Mumbai",
      description:
        "Manage professional transportation requirements with corporate taxi service in Mumbai. Flexible cab arrangements support office employees, management teams, visiting clients, business delegations, and executives travelling between commercial establishments, residential locations, and corporate offices."
    },
    {
      name: "Mumbai Corporate Cab Booking",
      description:
        "Organise company transportation through convenient Mumbai corporate cab booking assistance. Share employee requirements, office addresses, pickup locations, travel schedules, vehicle preferences, and contract duration to receive a customised corporate transportation quotation."
    },
    {
      name: "Best Corporate Cab Service Mumbai",
      description:
        "When evaluating the best corporate cab service in Mumbai, consider vehicle suitability, employee transportation requirements, schedule coordination, fare transparency, and booking flexibility. DK Tours & Travels helps businesses explore customised transportation arrangements according to their operational needs."
    },
    {
      name: "Affordable Corporate Taxi Mumbai",
      description:
        "Explore affordable corporate taxi rental options in Mumbai for companies managing employee transportation expenses. Compare sedan rentals, MPV packages, monthly contract quotations, daily pickup and drop requirements, and customised fleet arrangements according to organisational budgets."
    },
    {
      name: "Mumbai Employee Transportation Service",
      description:
        "Simplify workforce mobility with Mumbai employee transportation service from DK Tours & Travels. Customised arrangements support employee pickup and drop, residential route planning, office transfers, shift-based transportation requirements, and scheduled commuting for corporate establishments."
    },
    {
      name: "Mumbai Office Pickup and Drop Cab",
      description:
        "Coordinate employee commuting through Mumbai office pickup and drop cab arrangements. Organise residential pickups, designated office drop locations, scheduled departure timings, and suitable vehicle categories for companies requiring structured daily employee transportation."
    },
    {
      name: "Mumbai Staff Transportation Taxi",
      description:
        "Provide convenient commuting arrangements for your workforce with Mumbai staff transportation taxi services. Explore customised transportation packages for industrial employees, office personnel, IT professionals, management teams, and businesses requiring scheduled staff movement."
    },
    {
      name: "Mumbai IT Company Cab Service",
      description:
        "Support technology professionals with Mumbai IT company cab service for daily office commutes, employee transportation, business meetings, and scheduled project visits. Flexible rental enquiries accommodate IT companies, software development centres, and technology establishments."
    },
    {
      name: "Mumbai Business Travel Cab Booking",
      description:
        "Arrange convenient transportation for professional commitments with Mumbai business travel cab booking. Private chauffeur-driven vehicles suit client meetings, corporate conferences, supplier visits, management appointments, industrial inspections, and intercity business journeys."
    },
    {
      name: "Mumbai Corporate Airport Transfer",
      description:
        "Coordinate professional airport transportation with Mumbai corporate airport transfer arrangements. Arrange suitable vehicles for executives, visiting employees, business delegates, and corporate guests travelling between Mumbai International Airport, offices, hotels, and commercial establishments."
    },
    {
      name: "Mumbai Employee Shuttle Service",
      description:
        "Explore customised Mumbai employee shuttle service arrangements for companies managing regular workforce transportation. Suitable vehicle configurations and scheduled routes help coordinate staff movement between residential pickup points, designated meeting locations, and office premises."
    },
    {
      name: "Mumbai Monthly Corporate Car Rental",
      description:
        "Plan long-term company transportation through Mumbai monthly corporate car rental enquiries. Customised rental proposals can accommodate dedicated vehicle requirements, executive transportation, employee commuting, scheduled office journeys, and business travel according to contract duration."
    },
    {
      name: "Mumbai Daily Office Cab Service",
      description:
        "Organise regular employee commutes through Mumbai daily office cab service arrangements. Coordinate pickup locations, office destinations, departure schedules, passenger requirements, and suitable vehicle categories for companies planning recurring transportation throughout the working week."
    },
    {
      name: "Mumbai Corporate Outstation Taxi",
      description:
        "Manage professional journeys beyond Mumbai with Mumbai corporate outstation taxi arrangements. Private cab packages support business visits to Pune, Nashik, Surat, Ahmedabad, Vadodara, and other destinations for management meetings, industrial inspections, and corporate events."
    },
    {
      name: "Mumbai Chauffeur Driven Corporate Car",
      description:
        "Arrange professional executive transportation with Mumbai chauffeur driven corporate car rentals. Suitable vehicles support management appointments, visiting directors, client meetings, business conferences, hotel transfers, and scheduled corporate travel requirements."
    },
    {
      name: "Mumbai Corporate Innova Rental",
      description:
        "Choose Toyota Innova and Innova Crysta rental options for spacious executive transportation and corporate group journeys. These MPVs suit management teams, visiting business delegates, airport transfers, client visits, and extended intercity corporate travel."
    },
    {
      name: "Mumbai Corporate Ertiga Cab Service",
      description:
        "Explore Maruti Suzuki Ertiga rental arrangements for practical corporate transportation in Mumbai. Its versatile passenger seating suits small employee groups, office transfers, visiting teams, airport pickups, and scheduled business journeys according to luggage requirements."
    },
    {
      name: "Mumbai Corporate Sedan Taxi",
      description:
        "Arrange economical sedan transportation for individual executives, office employees, and business visitors with Mumbai corporate sedan taxi packages. Swift Dzire and Hyundai Aura options suit airport transfers, daily office commutes, professional appointments, and intercity business journeys."
    },
    {
      name: "Mumbai 24x7 Corporate Cab Service",
      description:
        "Coordinate transportation for different working schedules through Mumbai 24x7 corporate cab service enquiries. Advance arrangements can accommodate early morning office shifts, late-night employee drops, airport transfers, emergency business travel, and scheduled corporate transportation requirements."
    }
  ],

  tableData: [
    ["Mumbai Corporate Cab Service"],
    ["Corporate Taxi Service in Mumbai"],
    ["Mumbai Corporate Cab Booking"],
    ["Best Corporate Cab Service Mumbai"],
    ["Affordable Corporate Taxi Mumbai"],
    ["Mumbai Employee Transportation Service"],
    ["Mumbai Office Pickup and Drop Cab"],
    ["Mumbai Staff Transportation Taxi"],
    ["Mumbai IT Company Cab Service"],
    ["Mumbai Business Travel Cab Booking"],
    ["Mumbai Corporate Airport Transfer"],
    ["Mumbai Employee Shuttle Service"],
    ["Mumbai Monthly Corporate Car Rental"],
    ["Mumbai Daily Office Cab Service"],
    ["Mumbai Corporate Outstation Taxi"],
    ["Mumbai Chauffeur Driven Corporate Car"],
    ["Mumbai Corporate Innova Rental"],
    ["Mumbai Corporate Ertiga Cab Service"],
    ["Mumbai Corporate Sedan Taxi"],
    ["Mumbai 24x7 Corporate Cab Service"]
  ],

  whychoose: [
    {
      WhyChooseheading: "Professional Corporate Cab Service In Mumbai",
      WhyChoosedescription:
        "DK Tours & Travels offers customised transportation arrangements for companies, IT establishments, manufacturing units, and commercial offices. Explore dedicated vehicle rentals for employee commuting, executive appointments, airport transfers, business meetings, and scheduled corporate journeys."
    },
    {
      WhyChooseheading: "Customised Employee Pickup And Drop Transportation",
      WhyChoosedescription:
        "Coordinate workforce commuting with transportation arrangements designed around office locations, employee residential areas, preferred pickup points, and shift schedules. Customised route planning enquiries help companies organise daily staff transportation according to their operational requirements."
    },
    {
      WhyChooseheading: "Multiple Sedan SUV Ertiga Kia Carens And Innova Crysta Vehicles",
      WhyChoosedescription:
        "Select suitable transportation according to employee strength, passenger capacity, luggage requirements, and executive preferences. Explore Swift Dzire and Hyundai Aura sedans, Ertiga and Kia Carens MPVs, and premium Innova Crysta rentals for different corporate travel requirements."
    },
    {
      WhyChooseheading: "Flexible Monthly Corporate Cab Rental Contracts",
      WhyChoosedescription:
        "Businesses requiring regular transportation can explore monthly corporate car rental quotations according to fleet requirements and contract duration. Customised enquiries support dedicated vehicles, scheduled employee commutes, executive transportation, and recurring office pickup and drop arrangements."
    },
    {
      WhyChooseheading: "Convenient Airport Transfers For Corporate Executives And Employees",
      WhyChoosedescription:
        "Organise transportation between Mumbai International Airport, corporate offices, hotels, and business meeting locations. Advance booking arrangements help coordinate executive pickups, visiting employee transfers, business delegate transportation, luggage requirements, and preferred flight schedules."
    },
    {
      WhyChooseheading: "Corporate Outstation Cab Services For Business Travel",
      WhyChoosedescription:
        "Manage intercity business commitments with customised corporate outstation transportation. Explore private cab arrangements for Pune, Nashik, Surat, Ahmedabad, Vadodara, and other destinations for management meetings, industrial inspections, conferences, and supplier visits."
    },
    {
      WhyChooseheading: "Transparent Corporate Cab Rental Quotations And Fleet Planning",
      WhyChoosedescription:
        "Understand company transportation expenses through detailed rental quotations based on vehicle categories, employee requirements, journey distances, booking duration, and contract preferences. Discuss applicable tolls, parking, driver allowances, and package inclusions before confirming corporate arrangements."
    },
    {
      WhyChooseheading: "Dedicated Booking Assistance For Corporate Transportation Requirements",
      WhyChoosedescription:
        "Simplify corporate transportation planning by sharing your office locations, employee count, pickup routes, vehicle preferences, and travel schedules with DK Tours & Travels. Receive customised booking assistance for daily commuting, executive travel, airport transfers, and business journeys."
    }
  ]
};


const faqData = [
  {
    question: "How can Mumbai Corporate Cabs Service simplify employee transportation?",
    answer: "Pune Taxi Service offers dedicated corporate cab arrangements for employee commuting, executive travel, client pickups, and scheduled business transportation.",
  },
  {
    question: "Does corporate cab rental support daily employee pickup and drop?",
    answer: "Companies can request customised transportation schedules based on employee locations, shift timings, office hours, and designated routes.",
  },
  {
    question: "Which Mumbai business districts are covered by corporate cabs?",
    answer: "Corporate transportation enquiries cover BKC, Powai, Andheri MIDC, Lower Parel, Goregaon, Malad, and other commercial hubs.",
  },
  {
    question: "Can organisations arrange monthly corporate transportation contracts?",
    answer: "Monthly rental packages can be discussed according to workforce strength, vehicle requirements, operating schedules, and contract duration.",
  },
  {
    question: "Are premium vehicles available for senior management and visiting executives?",
    answer: "Innova Crysta, Kia Carens, and other suitable vehicles can be requested for executive transfers, client meetings, and business hospitality.",
  },
  {
    question: "Managing transportation for employees working night shifts?",
    answer: "Customised night-shift cab arrangements can accommodate employee schedules, designated pickup points, route planning, and agreed safety requirements.",
  },
  {
    question: "Could companies reserve cabs for Mumbai airport business transfers?",
    answer: "Dedicated airport transportation can accommodate executive arrivals, international guests, hotel transfers, and scheduled corporate departures.",
  },
  {
    question: "Are larger vehicles available for corporate events and conferences?",
    answer: "Tempo Traveller, Force Urbania, and Mini Bus rental enquiries accommodate conferences, exhibitions, employee outings, and team-building events.",
  },
  {
    question: "Can businesses request GST invoices for corporate cab bookings?",
    answer: "Companies can discuss GST invoice requirements, billing frequency, payment terms, and documentation before finalising their rental agreement.",
  },
  {
    question: "What details are required to receive a corporate cab service quotation?",
    answer: "Share employee count, pickup locations, office timings, vehicle preferences, and contract duration with Pune Taxi Service.",
  },
];

const testimonials = [
  {
    id: 1,
    name: "Mr. Rohan Deshmukh",
    feedback: "Coordinating daily employee transportation across Powai and Andheri required structured planning. The corporate cab proposal suited our operational needs.",
    rating: 5,
  },
  {
    id: 2,
    name: "Mrs. Ananya Kulkarni",
    feedback: "Our annual conference required executive pickups and group transfers. Pune Taxi Service explained suitable vehicle categories and scheduling arrangements.",
    rating: 5,
  },
];




  const Images = [
    {
      place: "/images/keyword/1.jpg",
      text: "Mumbai Outstation Cabs",
      link: "mumbai-outstation-cabs",
    },
    {
      place: "/images/keyword/2.jpg",
      text: "Mumbai to Mahabaleshwar Cab",
      link: "mumbai-to-mahabaleshwar-cab",
    },
    {
      place: "/images/keyword/3.jpg",
      text: "Mumbai to Goa Cabs",
      link: "mumbai-to-goa-cabs",
    },
    {
      place: "/images/keyword/4.jpg",
      text: "Mumbai to Shirdi Cab",
      link: "mumbai-to-shirdi-cab",
    },
    {
      place: "/images/keyword/5.jpg",
      text: "Mumbai to Nashik Cab",
      link: "mumbai-to-nashik-cab",
    },
    {
      place: "/images/keyword/6.jpg",
      text: "Mumbai to Kolhapur Cab",
      link: "mumbai-to-kolhapur-cab",
    },
    {
      place: "/images/keyword/7.jpg",
      text: "Mumbai to Pune Cab",
      link: "mumbai-to-pune-cab",
    },
    {
      place: "/images/keyword/8.jpg",
      text: "Mumbai to Aurangabad Cab",
      link: "mumbai-to-aurangabad-cab",
    },
    {
      place: "/images/keyword/9.jpg",
      text: "Mumbai to Bhimashankar Cab",
      link: "mumbai-to-bhimashankar-cab",
    },
    {
      place: "/images/keyword/10.jpg",
      text: "Mumbai to Ashtavinayak Cab Service",
      link: "mumbai-to-ashtavinayak-cab-service",
    },
    {
      place: "/images/keyword/11.jpg",
      text: "Mumbai to 5 Jyotirlinga Cab",
      link: "mumbai-to-5-jyotirlinga-cab",
    },
    {
      place: "/images/keyword/12.jpg",
      text: "Mumbai to Lonavala Cab",
      link: "mumbai-to-lonavala-cab",
    },
    {
      place: "/images/keyword/13.jpg",
      text: "Mumbai to Konkan Darshan Cab Booking",
      link: "mumbai-to-konkan-darshan-cab-booking",
    },
    {
      place: "/images/keyword/14.jpg",
      text: "Mumbai to Alibaug Cab",
      link: "mumbai-to-alibaug-cab",
    },
    {
      place: "/images/keyword/15.jpg",
      text: "Mumbai to Ahmednagar Cab",
      link: "mumbai-to-ahmednagar-cab",
    },
    {
      place: "/images/keyword/16.jpg",
      text: "Mumbai to Matheran Cab",
      link: "mumbai-to-matheran-cab",
    },
    {
      place: "/images/keyword/17.jpg",
      text: "Mumbai to Jalgaon Cab Booking / Dhule",
      link: "mumbai-to-jalgaon-cab-booking-dhule",
    },
    {
      place: "/images/keyword/18.jpg",
      text: "Mumbai to Lavasa Cab",
      link: "mumbai-to-lavasa-cab",
    },
    {
      place: "/images/keyword/19.jpg",
      text: "Mumbai to Panchgani Cab",
      link: "mumbai-to-panchgani-cab",
    },
    {
      place: "/images/keyword/20.jpg",
      text: "Mumbai to Khandala Taxi Fare",
      link: "mumbai-to-khandala-taxi-fare",
    },
    {
      place: "/images/keyword/21.jpg",
      text: "Mumbai to Surat Cab",
      link: "mumbai-to-surat-cab",
    },
    {
      place: "/images/keyword/22.jpg",
      text: "Mumbai to Ahmedabad Cab",
      link: "mumbai-to-ahmedabad-cab",
    },
    {
      place: "/images/keyword/23.jpg",
      text: "Mumbai to Narmada Parikrama Cab Booking",
      link: "mumbai-to-narmada-parikrama-cab-booking",
    },
    {
      place: "/images/keyword/24.jpg",
      text: "Mumbai to Baroda Cabs",
      link: "mumbai-to-baroda-cabs",
    },
    {
      place: "/images/keyword/25.jpg",
      text: "Mumbai to Daman Taxi",
      link: "mumbai-to-daman-taxi",
    },

  ];












const productSchema = {
  "@context": "https://schema.org",
  "@type": "Product",
  "name": "Mumbai Corporate Cabs Service",
  "image": "https://www.dktourstravels.com/assets/images/mumbai-corporate-cabs-service.webp",
  "description": "Enhance your organization's daily mobility with Mumbai Corporate Cabs Service from DK Tours & Travels. Our customized monthly employee transportation and executive car rental solutions for multinational companies and business organizations feature Swift Dzire, Ertiga, Toyota Rumion, Kia Carens and Innova Crysta. Arrange office pickups and drops, corporate event transportation, airport transfers and business meetings across BKC, Powai, Andheri, Lower Parel and Nariman Point with professional chauffeurs and flexible corporate travel packages.",
  "brand": {
    "@type": "Brand",
    "name": "DK Tours & Travels"
  },
  "aggregateRating": {
    "@type": "AggregateRating",
    "ratingValue": "4.8",
    "ratingCount": "21856"
  },
  "offers": {
    "@type": "Offer",
    "priceCurrency": "INR",
    "availability": "https://schema.org/InStock",
    "url": "https://www.dktourstravels.com/mumbai-corporate-cabs-service"
  }
};



  return (
    <div>



<Helmet>
  <title>Mumbai Corporate Cabs Service | Customized Monthly Employee Transportation and Executive Car Rental Solutions for Business Organizations | +91 7498222026</title>

  <meta
    name="description"
    content="Book Mumbai Corporate Cabs Service with DK Tours & Travels for monthly employee transportation, executive car rentals and business travel. Call +91 7498222026."
  />

  <meta
    name="keywords"
    content="Mumbai Corporate Cabs Service, Mumbai Corporate Cab Service, Corporate Taxi Service in Mumbai, Mumbai Corporate Cab Booking, Best Corporate Cab Service Mumbai, Affordable Corporate Car Rental Mumbai, Monthly Employee Transportation Mumbai, Corporate Office Pickup and Drop Mumbai"
  />

  <link
    rel="canonical"
    href="https://www.dktourstravels.com/mumbai-corporate-cabs-service"
  />

  <script type="application/ld+json">
    {JSON.stringify(productSchema)}
  </script>
</Helmet>


      <section className="vir-breadcrumb-hero">
        <div className="vir-breadcrumb-container">
          <div className="vir-breadcrumb-content">
            <h1>{cardData.keyword}</h1>
          </div>
        </div>
        <div className="vir-breadcrumb-bottom-line" />
      </section>







      <section>
        <div className="container-fluid p-0" >
          <div className="row container-fluid px-md-2">
            <div className="col-12 col-md-7 bg-foootr">
              <img src='/images/keyword/131.jpg' alt='img' className='img-fluid' />
              <h3 className="py-1"
                style={{
                  color: '#183765', // Red color for the title 
                  textShadow: '5px 5px 10px rgba(255, 255, 255, 0.7)', // Light shadow effect
                  fontWeight: 'bold'
                }}


              >DK Tours & Travels: {cardData.keyword} </h3><p className='fw-bold '>{cardData.headingDescription}</p>

              <div className="topPlaces">

                <p className="sectionLead">Top Places to visit from {cardData.keyword} </p>
                {cardData.topPlaces.map((place, index) => (
                  <article key={index} className="placeCard borderr" tabIndex="0">
                    <span className="placeBadge">{String(index + 1).padStart(2, "0")}</span>

                    <div className="placeBody">
                      <h4 className="placeTitle">{place.title}</h4>
                      <p className="placeDesc">{place.description}</p>

                    </div>

                    <span className="placeArrow" aria-hidden>›</span>
                  </article>
                ))}
              </div>





              <div className="services-section">
                {cardData.services.map((service, index) => (
                  <div className="service-card" key={index}>
                    <div className="service-content">
                      <h4>{service.name}</h4>
                      <span className="line"></span>
                      <p>{service.description}</p>
                    </div>

                    <div className="service-icon">
                      <i className="fas fa-arrow-right"></i>
                    </div>
                  </div>
                ))}
              </div>

              <div className="keyword-grid">
                {cardData.tableData.flat().map((keyword, index) => (
                  <div key={index} className="keyword-item">
                    <span className="keyword-bullet">-</span>
                    {keyword}
                  </div>
                ))}
              </div>



              <div id="why-choose-section" className="why-choose-section">

                <h2 className="section-title text-dark">
                  Why Choose <span>DK Tours & Travels</span>
                </h2>

                <div className="bento-grid">
                  {cardData.whychoose.map((item, index) => (
                    <div className="bento-card" key={index}>

                      <div className="bento-number">
                        {String(index + 1).padStart(2, "0")}
                      </div>

                      <h4>{item.WhyChooseheading}</h4>

                      <p>{item.WhyChoosedescription}</p>

                    </div>
                  ))}
                </div>

              </div>



              <div className="row twm-faq-section-1 m-b30">


                <div className=" col-md-12 wow fadeInDown" data-wow-delay="0.2">
                  <div className="twm-faq-info-wrap">

                    <div className="section-head left">
                      <h2 className="twm-large-title site-text-dark">FAQS {cardData.keyword} For DK Tours & Travels </h2>
                    </div>


                    <div className="twm-faq-info">
                      <div className="accordion twm-acdn" id="sf-faq-accordion">

                        <FaqSection
                          title=""
                          subtitle=""
                          items={faqData}
                        />

                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <TestimonialSectionKeyword
                testimonials={testimonials}
              />


              <ContactShowcase keyword={cardData.keyword} />
            </div>

            <div className='col-12 col-md-4' >
              <div className="routeList">
                {Images.map((e, i) => {
                  const isExternal = typeof e.link === "string" && /^https?:\/\//i.test(e.link);
                  const href = isExternal ? e.link : `/${String(e.link || "").replace(/^\/+/, "")}`;

                  return (
                    <a
                      key={e.link || i}
                      href={href}
                      className="routeItem"
                      aria-label={e.text}
                      {...(isExternal ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    >
                      <div className="routeThumb">
                        <img src={e.place} alt="" loading="lazy" />
                      </div>

                      <div className="routeMeta">
                        <h6 className="routeTitle">{e.text}</h6>
                        <span className="routeUnderline" />
                      </div>

                      <span className="routeArrow" aria-hidden>›</span>
                    </a>
                  );
                })}
              </div>




              <div>
                <FleetHighway />
              </div>
              <div className="pc-contact">
                <h4 className="pc-title">Contact Information</h4>

                <div className="pc-grid">
                  {/* Phones */}
                  <section className="pc-tile">
                    <header className="pc-tile-head">
                      <i className="fas fa-phone-alt"></i>
                      <span>Phone Numbers</span>
                    </header>

                    <div className="pc-list">
                      <a href="tel:+917498222026" className="pc-call">
                        +91 7498222026
                      </a>
                      <a href="tel:+918169411406" className="pc-call">
                        +91 8169411406
                      </a>
                      <a href="tel:+919405802004" className="pc-call">
                        +91 9405802004
                      </a>
                      <a href="tel:+919022690240" className="pc-call">
                        +91 9022690240
                      </a>
                    </div>

                    <div className="pc-cta">
                      <a
                        href="https://wa.me/917498222026"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="pc-whats"
                      >
                        <i className="bi bi-whatsapp"></i> WhatsApp
                      </a>

                      <a href="tel:+917498222026" className="pc-primary">
                        Call Now
                      </a>
                    </div>
                  </section>

                  {/* Email */}
                  <section className="pc-tile">
                    <header className="pc-tile-head">
                      <i className="fa-solid fa-envelope"></i>
                      <span>Email</span>
                    </header>

                    <a href="mailto:booking@dktourstravels.com" className="pc-email">
                      booking@dktourstravels.com
                    </a>
                  </section>

                  {/* Address */}
                  <section className="pc-tile">
                    <header className="pc-tile-head">
                      <i className="fa-solid fa-location-dot"></i>
                      <span>Address</span>
                    </header>

                    <address className="pc-address">
                      <strong>DK Tours & Travels</strong><br />
                      Ganganagar Chs Sector,
                      20, Sector 15 Rd, Sector 16,
                      Kopar Khairane, Navi Mumbai,
                      Maharashtra-400709





                    </address>
                  </section>
                </div>
              </div>


            </div>
          </div>
        </div>
      </section>


    </div>
  );
}

export default Mumbaicorporatecabservice;