import BusRatesTable from './BusRatesTable';
import './smallkey.css';
import { Helmet } from 'react-helmet';
import FaqSection from './FAQKeyword';
import FleetHighway from './FleetHighway';
import ContactShowcase from './phoneToWhatsApp';
import TestimonialSectionKeyword from './TestimonialSectionKeyword';

function Cabservicemahape() {

const cardData = {
  keyword: "Cab Service Mahape",

  headingDescription:
    "Reliable transportation is essential for professionals working in Mahape's busy IT parks and industrial establishments. DK Tours & Travels offers Cab Service Mahape for corporate employees, business executives, residential passengers, and families planning local or outstation journeys. Arrange convenient pickups from Millennium Business Park, Mahape MIDC, and surrounding Navi Mumbai locations. Choose from Swift Dzire, Hyundai Aura, Ertiga, Kia Carens, and Innova Crysta rental options according to your travel requirements. Explore employee transportation, airport transfers, corporate cab packages, one-way taxis, round-trip bookings, and customised outstation journeys with transparent fare quotations and convenient online reservation assistance.",

  topPlaces: [
    {
      title: "Pune",
      description:
        "Travel from Mahape to Pune for corporate meetings, industrial visits, educational purposes, and family journeys. Dedicated intercity cab packages connect passengers with Hinjewadi, Kharadi, Chakan MIDC, Pimpri Chinchwad, and other prominent business and residential destinations."
    },
    {
      title: "Lonavala",
      description:
        "Enjoy a refreshing weekend surrounded by Lonavala's scenic mountains, beautiful waterfalls, historical caves, and peaceful resorts. Customised cab transportation suits corporate team outings, family picnics, group holidays, and relaxing sightseeing excursions throughout the Western Ghats."
    },
    {
      title: "Nashik",
      description:
        "Combine professional commitments with cultural exploration in Nashik, known for its industrial establishments, vineyards, ancient temples, and historical attractions. Private cab arrangements support corporate appointments, family visits, religious journeys, and sightseeing excursions around Panchavati."
    },
    {
      title: "Daman",
      description:
        "Spend relaxing holidays exploring Daman's scenic beaches, Portuguese architecture, historic forts, and coastal resorts. Flexible outstation cab packages accommodate corporate retreats, family vacations, business visits to nearby industrial areas, and personalised weekend sightseeing itineraries."
    },
    {
      title: "Shirdi",
      description:
        "Organise a peaceful pilgrimage to Shri Sai Baba Samadhi Mandir with dedicated transportation from Mahape. Comfortable cab arrangements suit family devotees, senior citizens, religious groups, and travellers combining Shirdi Darshan with nearby Shani Shingnapur visits."
    },
    {
      title: "Panchgani",
      description:
        "Experience the natural beauty of Panchgani through its refreshing mountain climate, strawberry plantations, and scenic viewpoints. Private cab packages allow families and corporate groups to explore Table Land, Sydney Point, Parsi Point, and surrounding attractions."
    },
    {
      title: "Bhimashankar",
      description:
        "Discover spiritual tranquillity at Bhimashankar Jyotirlinga Temple amidst the forested landscapes of the Western Ghats. Personalised pilgrimage transportation accommodates religious groups, senior citizens, family devotees, and nature enthusiasts planning meaningful journeys beyond Navi Mumbai."
    },
    {
      title: "Vadodara",
      description:
        "Connect Mahape with Vadodara's industrial zones, commercial establishments, educational institutions, and magnificent cultural landmarks. Chauffeur-driven cab packages support business meetings, industrial inspections, family visits, and sightseeing excursions to Laxmi Vilas Palace and surrounding attractions."
    },
    {
      title: "Harihareshwar",
      description:
        "Unwind along Harihareshwar's picturesque coastline while exploring its ancient temple and peaceful natural surroundings. Customised outstation cab arrangements suit family holidays, religious visits, romantic getaways, and travellers discovering Maharashtra's beautiful Konkan coastal destinations."
    },
    {
      title: "Goa",
      description:
        "Plan an exciting coastal vacation featuring Goa's beautiful beaches, historic churches, lively markets, and tropical resorts. Flexible transportation packages accommodate corporate team outings, family holidays, honeymoon journeys, and extended sightseeing across North and South Goa."
    }
  ],

  services: [
    {
      name: "Cab Service in Mahape",
      description:
        "DK Tours & Travels provides cab service in Mahape for industrial employees, IT professionals, business executives, and residential passengers. Explore suitable chauffeur-driven transportation for office commutes, scheduled appointments, airport connections, family journeys, and outstation travel."
    },
    {
      name: "Mahape Cab Booking",
      description:
        "Reserve transportation according to your professional or personal schedule through Mahape cab booking assistance. Submit your pickup address, departure date, passenger count, destination information, and vehicle preferences to receive a customised cab rental quotation."
    },
    {
      name: "Mahape Taxi Service",
      description:
        "From industrial estate visits to everyday residential journeys, Mahape taxi service simplifies transportation across Navi Mumbai. Flexible rental options suit corporate meetings, railway station connections, shopping trips, medical appointments, family visits, and private intercity transfers."
    },
    {
      name: "Best Cab Service Mahape",
      description:
        "Vehicle suitability, passenger comfort, booking convenience, and transparent pricing are important considerations when selecting the best cab service in Mahape. DK Tours & Travels assists passengers with transportation options designed around their individual travel requirements."
    },
    {
      name: "Mahape Taxi Booking Online",
      description:
        "Organise your upcoming journey without unnecessary booking complications through Mahape taxi booking online assistance. Provide your office or residential pickup address, travel schedule, destination details, passenger requirements, and preferred vehicle category for personalised rental quotations."
    },
    {
      name: "Affordable Cab Service Mahape",
      description:
        "Control your transportation expenses by exploring affordable cab rental packages in Mahape. Compare economical sedan quotations, practical MPV options, journey distances, rental durations, corporate transportation requirements, and applicable additional charges before confirming your preferred reservation."
    },
    {
      name: "24x7 Taxi Service Mahape",
      description:
        "Employees working rotational shifts and passengers requiring early morning or late-night transportation can enquire about Mahape taxi availability. Advance reservations help coordinate suitable driver schedules, vehicle arrangements, office pickups, airport transfers, and preferred departure timings."
    },
    {
      name: "Mahape Corporate Cab Service",
      description:
        "DK Tours & Travels offers corporate cab service enquiries for businesses operating around Mahape MIDC and Millennium Business Park. Customised transportation arrangements support executive transfers, employee commutes, client visits, scheduled meetings, industrial appointments, and company outings."
    },
    {
      name: "Mahape Employee Transportation Cab",
      description:
        "Coordinate employee pickup and drop requirements with dedicated Mahape employee transportation cab packages. Businesses can discuss residential pickup routes, office shift timings, passenger capacity, recurring travel schedules, and suitable vehicle configurations for their workforce transportation needs."
    },
    {
      name: "Mahape IT Park Pickup Taxi",
      description:
        "Simplify professional travel with dedicated pickup taxi arrangements around Millennium Business Park and nearby Mahape technology establishments. Suitable transportation options accommodate IT employees, visiting clients, management executives, business delegates, and passengers travelling between corporate offices."
    },
    {
      name: "Mahape Airport Transfer Cab",
      description:
        "Arrange airport transportation directly from Mahape to Mumbai International Airport or Navi Mumbai International Airport. Advance cab reservations help coordinate flight schedules, passenger seating, luggage capacity, corporate office pickups, suitable departure timings, and designated terminal transfers."
    },
    {
      name: "Mahape to Mumbai Airport Taxi",
      description:
        "Reach Chhatrapati Shivaji Maharaj International Airport from Mahape with dedicated chauffeur-driven taxi transportation. Suitable rental packages accommodate corporate executives, international business visitors, domestic passengers, and families requiring convenient airport drops according to their flight schedules."
    },
    {
      name: "Mahape Outstation Cab Service",
      description:
        "Explore destinations beyond Navi Mumbai with Mahape outstation cab service from DK Tours & Travels. Flexible rental packages cover Pune, Goa, Nashik, Shirdi, Mahabaleshwar, and other destinations for corporate appointments, family vacations, and religious pilgrimages."
    },
    {
      name: "Mahape One Way Taxi",
      description:
        "Book direct one-way transportation from Mahape when immediate return travel is unnecessary. Suitable taxi packages accommodate industrial visits, business relocations, airport drops, residential transfers, extended holidays, and convenient destination connections across Maharashtra and neighbouring states."
    },
    {
      name: "Mahape Round Trip Cab",
      description:
        "Manage your onward and return transportation through customised Mahape round-trip cab packages. Flexible arrangements suit corporate meetings, industrial inspections, family holidays, religious tours, overnight accommodation stops, sightseeing excursions, and scheduled return journeys to Navi Mumbai."
    },
    {
      name: "Mahape Car Rental with Driver",
      description:
        "Concentrate on your business commitments or holiday experiences while a chauffeur handles the driving. Mahape car rental with driver arrangements accommodate corporate appointments, client transportation, local sightseeing, family outings, and personalised multi-day outstation travel itineraries."
    },
    {
      name: "Mahape Innova Cab Booking",
      description:
        "Select Toyota Innova or Innova Crysta for spacious passenger seating and comfortable long-distance transportation from Mahape. These versatile MPVs suit management executives, visiting business delegates, family groups, airport passengers, and travellers carrying additional luggage."
    },
    {
      name: "Mahape Ertiga Taxi Service",
      description:
        "Combine practical passenger capacity with economical transportation through Maruti Suzuki Ertiga taxi rental options in Mahape. Its versatile seating configuration suits employee groups, small families, corporate visitors, airport transfers, and comfortable outstation journeys according to luggage requirements."
    },
    {
      name: "Mahape Corporate Travel Cab",
      description:
        "Plan professional journeys with dedicated Mahape corporate travel cab arrangements from DK Tours & Travels. Customised rental enquiries accommodate management meetings, industrial site visits, business conferences, executive airport transfers, client transportation, and intercity corporate travel."
    },
    {
      name: "Mahape Taxi Fare and Charges",
      description:
        "Request detailed Mahape taxi fare and charges quotations to understand your transportation expenses before booking. Rental estimates depend on vehicle selection, journey distance, booking duration, pickup requirements, highway tolls, parking expenses, and applicable driver allowances."
    }
  ],

  tableData: [
    ["Cab Service in Mahape"],
    ["Mahape Cab Booking"],
    ["Mahape Taxi Service"],
    ["Best Cab Service Mahape"],
    ["Mahape Taxi Booking Online"],
    ["Affordable Cab Service Mahape"],
    ["24x7 Taxi Service Mahape"],
    ["Mahape Corporate Cab Service"],
    ["Mahape Employee Transportation Cab"],
    ["Mahape IT Park Pickup Taxi"],
    ["Mahape Airport Transfer Cab"],
    ["Mahape to Mumbai Airport Taxi"],
    ["Mahape Outstation Cab Service"],
    ["Mahape One Way Taxi"],
    ["Mahape Round Trip Cab"],
    ["Mahape Car Rental with Driver"],
    ["Mahape Innova Cab Booking"],
    ["Mahape Ertiga Taxi Service"],
    ["Mahape Corporate Travel Cab"],
    ["Mahape Taxi Fare and Charges"]
  ],

  whychoose: [
    {
      WhyChooseheading: "Comfortable And Affordable Cab Service In Mahape",
      WhyChoosedescription:
        "DK Tours & Travels helps passengers organise transportation for industrial appointments, office commutes, airport connections, and personal journeys. Flexible cab rental packages suit IT professionals, corporate executives, individual travellers, family groups, and passengers planning extended outstation holidays."
    },
    {
      WhyChooseheading: "Dedicated Corporate Cab Service For Mahape MIDC And Millennium Business Park",
      WhyChoosedescription:
        "Professional transportation requirements differ across IT companies, manufacturing industries, and commercial establishments. Customised corporate cab enquiries support executive transfers, business meetings, client pickups, industrial inspections, and scheduled employee transportation around Mahape MIDC and Millennium Business Park."
    },
    {
      WhyChooseheading: "Flexible Employee Pickup And Drop Transportation Service In Mahape",
      WhyChoosedescription:
        "Businesses can discuss customised employee transportation requirements according to office locations, workforce capacity, residential pickup routes, and shift schedules. Suitable cab rental arrangements support recurring transportation needs, rotational shift enquiries, coordinated office transfers, and corporate travel planning."
    },
    {
      WhyChooseheading: "Multiple AC Sedan SUV Ertiga Kia Carens And Innova Crysta Rental Options",
      WhyChoosedescription:
        "Choose vehicles that complement your passenger requirements and professional travel needs. Explore economical Swift Dzire and Hyundai Aura sedans, practical Ertiga and Kia Carens MPVs, premium Innova Crysta, and suitable group transportation options according to availability."
    },
    {
      WhyChooseheading: "Transparent Mahape Taxi Fare And Affordable Corporate Cab Rental Charges",
      WhyChoosedescription:
        "Maintain better control over personal and corporate transportation budgets through detailed rental quotations. Review vehicle charges, journey distances, booking durations, recurring travel requirements, highway tolls, parking expenses, and applicable driver allowances before confirming your transportation arrangements."
    },
    {
      WhyChooseheading: "Convenient Mumbai Airport And Navi Mumbai Airport Cab Transfers From Mahape",
      WhyChoosedescription:
        "Coordinate important flight connections with dedicated airport transportation arrangements from Mahape's corporate offices and industrial establishments. Advance reservations help manage flight schedules, passenger luggage, executive pickups, suitable departure timings, vehicle selection, and designated airport terminal transfers."
    },
    {
      WhyChooseheading: "Customised Mahape One Way Round Trip And Outstation Cab Packages",
      WhyChoosedescription:
        "Every business journey and family holiday has different transportation requirements. Explore direct one-way transfers, round-trip reservations, extended outstation packages, corporate outings, and personalised sightseeing journeys to Pune, Goa, Nashik, Shirdi, and other popular destinations."
    },
    {
      WhyChooseheading: "Easy Online Mahape Cab Booking And Advance Corporate Travel Reservations",
      WhyChoosedescription:
        "Simplify professional and personal transportation planning through online cab booking assistance with DK Tours & Travels. Share your office or residential pickup address, travel dates, passenger count, vehicle preferences, destination details, and recurring transportation requirements for customised quotations."
    }
  ]
};


const faqData = [
  {
    question: "Is Cab Service Mahape suitable for corporate and personal transportation?",
    answer: "Pune Taxi Service offers cab rental options for industrial visits, employee commuting, airport transfers, family functions, and outstation travel.",
  },
  {
    question: "Attending a business meeting at Millennium Business Park?",
    answer: "Dedicated taxi arrangements can accommodate executive transfers to Millennium Business Park, Loma IT Park, and nearby commercial establishments.",
  },
  {
    question: "Does Mahape cab hire support transportation for industrial employees?",
    answer: "Shift-based transportation enquiries cover Mahape MIDC, TTC Industrial Area, manufacturing facilities, and surrounding business locations.",
  },
  {
    question: "Where can travellers go for short holidays from Mahape?",
    answer: "Weekend cab rental options suit trips to Lonavala, Durshet, Matheran, Kashid, Bhandardara, and Harihareshwar.",
  },
  {
    question: "Could companies arrange dedicated monthly vehicles in Mahape?",
    answer: "Monthly corporate rental packages can be discussed according to employee strength, operational schedules, travel routes, and vehicle requirements.",
  },
  {
    question: "Which taxi models are suitable for Mahape to Mumbai Airport transfers?",
    answer: "Swift Dzire, Hyundai Aura, Ertiga, and Innova Crysta accommodate different passenger capacities and airport luggage requirements.",
  },
  {
    question: "Travelling from Mahape to Pune for technical training?",
    answer: "Intercity cab enquiries cover Hinjewadi, Chakan, Talawade, Ranjangaon MIDC, Magarpatta City, and other professional destinations.",
  },
  {
    question: "Can a Mahape rental cab wait during business appointments?",
    answer: "Hourly and full-day rental arrangements may include waiting periods, multiple office visits, and scheduled return transportation.",
  },
  {
    question: "Are group vehicles available for corporate outings from Mahape?",
    answer: "Tempo Traveller, Force Urbania, and Mini Bus rental enquiries accommodate employee outings, team-building activities, and corporate events.",
  },
  {
    question: "What information is needed to calculate Mahape taxi hire charges?",
    answer: "Provide your travel schedule, pickup point, destination, passenger count, and rental duration to Pune Taxi Service for pricing.",
  },
];

const testimonials = [
  {
    id: 1,
    name: "Mr. Pranav Karmali",
    feedback: "Back-to-back meetings across Mahape MIDC required a dedicated vehicle. The full-day sedan rental package suited my professional commitments.",
    rating: 5,
  },
  {
    id: 2,
    name: "Mrs. Shweta Pednekar",
    feedback: "Our office team wanted a weekend outing to Durshet. Pune Taxi Service explained suitable group vehicles and flexible travel packages.",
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
  "name": "Cab Service Mahape",
  "image": "https://www.dktourstravels.com/assets/images/cab-service-mahape.webp",
  "description": "Simplify your daily business transportation with Cab Service Mahape from DK Tours & Travels. Our dedicated corporate employee pickup and drop packages for MIDC industrial companies and technology parks include Swift Dzire, Ertiga, Toyota Rumion, Kia Carens and Innova Crysta. Arrange convenient transportation across Millennium Business Park, TTC Industrial Area and nearby commercial hubs. Choose professional drivers, comfortable airport transfers, monthly car rental plans and flexible one-way or round-trip outstation journeys.",
  "brand": {
    "@type": "Brand",
    "name": "DK Tours & Travels"
  },
  "aggregateRating": {
    "@type": "AggregateRating",
    "ratingValue": "4.8",
    "ratingCount": "20783"
  },
  "offers": {
    "@type": "Offer",
    "priceCurrency": "INR",
    "availability": "https://schema.org/InStock",
    "url": "https://www.dktourstravels.com/cab-service-mahape"
  }
};






  return (
    <div>
<Helmet>
  <title>Cab Service Mahape | Corporate Employee Pickup and Drop Packages for MIDC Industrial Companies and Technology Parks | +91 7498222026</title>

  <meta
    name="description"
    content="Book Cab Service Mahape with DK Tours & Travels for corporate employee transportation, MIDC office pickups, airport transfers and outstation trips. Call +91 7498222026."
  />

  <meta
    name="keywords"
    content="Cab Service Mahape, Cab Service in Mahape, Mahape Cab Booking, Mahape Taxi Service, Mahape Corporate Cab Service, Mahape Employee Transportation Cab, Mahape IT Park Pickup Taxi, Mahape Airport Transfer Cab, Mahape Outstation Cab Service"
  />

  <link
    rel="canonical"
    href="https://www.dktourstravels.com/cab-service-mahape"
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
              <img src='/images/keyword/124.jpg' alt='img' className='img-fluid' />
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

export default Cabservicemahape;