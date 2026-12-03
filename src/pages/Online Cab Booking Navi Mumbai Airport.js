import BusRatesTable from './BusRatesTable';
import './smallkey.css';
import { Helmet } from 'react-helmet';
import FaqSection from './FAQKeyword';
import FleetHighway from './FleetHighway';
import ContactShowcase from './phoneToWhatsApp';
import TestimonialSectionKeyword from './TestimonialSectionKeyword';

function Onlinecabbookingnavimumbai() {



const cardData = {
  keyword: "Online Cab Booking Navi Mumbai Airport",

  headingDescription:
    "DK Tours & Travels offers convenient Online Cab Booking Navi Mumbai Airport services for passengers planning airport pickups, departure drops, corporate transfers, and outstation journeys. Book your preferred chauffeur-driven vehicle according to your flight schedule, passenger count, luggage requirements, and destination. Explore economical Swift Dzire and Hyundai Aura sedans, spacious Ertiga and Kia Carens vehicles, premium Innova Crysta, and Tempo Traveller rental options. Arrange transportation across Mumbai, Navi Mumbai, Thane, Pune, Nashik, and surrounding destinations. Advance booking assistance, transparent fare quotations, flexible pickup schedules, and personalised airport transfer packages help simplify your travel experience.",

  topPlaces: [
    {
      title: "Navi Mumbai International Airport",
      description:
        "Arrange your airport transportation in advance through convenient online cab booking assistance. Suitable vehicle rental arrangements accommodate flight arrivals, scheduled departures, family passengers, corporate executives, and travellers requiring comfortable onward transportation to local or outstation destinations."
    },
    {
      title: "Ulwe",
      description:
        "Book convenient airport transportation from Ulwe's residential societies, commercial establishments, and developing neighbourhoods. Its proximity to Navi Mumbai International Airport makes Ulwe a suitable location for short-distance airport transfers, doorstep pickups, and scheduled departure journeys."
    },
    {
      title: "Panvel",
      description:
        "Connect Panvel's residential neighbourhoods, railway station, hotels, and commercial destinations with Navi Mumbai International Airport. Online cab booking enquiries help passengers arrange suitable transportation according to flight schedules, passenger requirements, and available luggage capacity."
    },
    {
      title: "Kharghar",
      description:
        "Reserve airport cab transportation from Kharghar's educational institutions, residential complexes, corporate establishments, and hotels. Flexible online booking arrangements accommodate students, business professionals, family passengers, and travellers planning early morning departures or late-night airport arrivals."
    },
    {
      title: "CBD Belapur",
      description:
        "Simplify airport connectivity from CBD Belapur's government offices, business districts, corporate establishments, and residential neighbourhoods. Advance online cab reservations accommodate executive transportation, client visits, family journeys, and scheduled airport pickups or drops."
    },
    {
      title: "Vashi",
      description:
        "Arrange comfortable airport transportation from Vashi's commercial markets, shopping centres, corporate offices, and residential locations. Online booking assistance supports individual passengers, corporate professionals, family travellers, and tourists requiring convenient transportation to Navi Mumbai International Airport."
    },
    {
      title: "Airoli",
      description:
        "Connect Airoli's technology parks, corporate establishments, and residential neighbourhoods with Navi Mumbai International Airport. Personalised online cab booking arrangements accommodate software professionals, business delegates, visiting clients, and families requiring scheduled airport transportation."
    },
    {
      title: "Thane",
      description:
        "Book suitable airport transportation from Thane's residential and commercial destinations, including Ghodbunder Road, Majiwada, Manpada, and Wagle Estate. Advance reservations help coordinate pickup schedules, passenger requirements, vehicle selection, and comfortable airport departure journeys."
    },
    {
      title: "Pune",
      description:
        "Arrange long-distance airport cab transportation between Pune and Navi Mumbai International Airport through online booking enquiries. Suitable rental packages accommodate passengers travelling from Hinjewadi, Wakad, Baner, Kharadi, Hadapsar, and Pimpri Chinchwad according to flight schedules."
    },
    {
      title: "Nashik",
      description:
        "Plan comfortable intercity airport transportation between Nashik and Navi Mumbai International Airport. Flexible online cab booking arrangements accommodate corporate executives, family passengers, religious devotees, and travellers requiring convenient transportation from Nashik Road, Panchavati, and nearby destinations."
    }
  ],

  services: [
    {
      name: "Online Cab Booking Navi Mumbai Airport",
      description:
        "DK Tours & Travels provides online cab booking assistance for convenient Navi Mumbai Airport transportation. Submit your flight details, pickup address, destination information, passenger count, and preferred vehicle category to receive personalised airport transfer quotations."
    },
    {
      name: "Navi Mumbai Airport Online Cab Booking",
      description:
        "Organise your airport arrival or departure journey through Navi Mumbai Airport online cab booking enquiries. Flexible transportation arrangements accommodate individual passengers, corporate executives, family travellers, and groups requiring suitable vehicles according to their flight schedules."
    },
    {
      name: "Book Cab Online Navi Mumbai Airport",
      description:
        "Reserve your preferred airport cab before your scheduled journey through convenient online booking assistance. Choose suitable sedan, MPV, premium car, or group transportation options according to passenger count, luggage requirements, destination distance, and travel preferences."
    },
    {
      name: "Navi Mumbai Airport Cab Booking Online",
      description:
        "Simplify airport transportation planning with Navi Mumbai Airport cab booking online services from DK Tours & Travels. Advance reservations help coordinate suitable vehicles, designated pickup locations, flight arrival schedules, passenger requirements, and convenient destination drops."
    },
    {
      name: "Online Taxi Booking Navi Mumbai Airport",
      description:
        "Arrange comfortable chauffeur-driven taxi transportation through online booking enquiries for Navi Mumbai International Airport. Suitable rental packages accommodate hotel transfers, residential pickups, corporate office connections, railway station drops, and onward outstation journeys across Maharashtra."
    },
    {
      name: "Best Online Cab Booking Navi Mumbai Airport",
      description:
        "Selecting the best online airport cab booking service involves reviewing vehicle options, fare transparency, pickup coordination, passenger comfort, and driver arrangements. DK Tours & Travels provides personalised booking assistance according to individual airport transportation requirements."
    },
    {
      name: "Cheap Online Cab Booking Navi Mumbai Airport",
      description:
        "Manage your airport transportation expenses by comparing economical online cab rental quotations. Explore Swift Dzire, Hyundai Aura, and other suitable sedan options according to pickup distance, passenger count, luggage requirements, and applicable airport transportation charges."
    },
    {
      name: "Reliable Online Cab Booking Navi Mumbai Airport",
      description:
        "Plan your airport journey with advance online reservations and clear communication regarding flight schedules, pickup instructions, and destination details. Confirming vehicle availability, driver arrangements, and passenger requirements beforehand helps simplify your airport transportation experience."
    },
    {
      name: "Instant Cab Booking Navi Mumbai Airport",
      description:
        "Passengers requiring immediate airport transportation can submit instant cab booking enquiries with DK Tours & Travels. Share your current pickup location, destination address, passenger count, and vehicle preferences to check suitable transportation availability before confirming your journey."
    },
    {
      name: "Advance Cab Booking Navi Mumbai Airport",
      description:
        "Prepare for your upcoming flight by reserving airport transportation in advance. Early cab booking enquiries help coordinate preferred vehicle categories, pickup schedules, luggage requirements, passenger details, and personalised airport transfers according to your planned travel itinerary."
    },
    {
      name: "24x7 Online Cab Booking Navi Mumbai Airport",
      description:
        "Passengers travelling at different hours can submit online airport cab booking enquiries according to their flight schedules. Confirm suitable vehicle and driver availability for daytime journeys, overnight airport arrivals, early morning departures, and extended outstation transfers."
    },
    {
      name: "Late Night Online Cab Booking Navi Mumbai Airport",
      description:
        "Arrange comfortable transportation for late-night flight arrivals and departures through advance online cab booking assistance. Confirm your arrival terminal, designated meeting location, destination address, luggage requirements, and vehicle availability before commencing your overnight airport journey."
    },
    {
      name: "Early Morning Online Cab Booking Navi Mumbai Airport",
      description:
        "Prepare for early morning flights with prearranged airport cab transportation from your preferred pickup location. Schedule your journey according to travel distance, anticipated road conditions, airline check-in requirements, and confirmed vehicle availability to allow sufficient time."
    },
    {
      name: "Instant Cab Booking Navi Mumbai Airport",
      description:
        "Need airport transportation at short notice? Request suitable cab availability through DK Tours & Travels for immediate pickup requirements. Explore available vehicle categories for individual journeys, family transfers, business appointments, and onward transportation after airport arrival."
    },
    {
      name: "Best Online Cab Booking Navi Mumbai Airport",
      description:
        "Find suitable online airport transportation by comparing rental packages, seating configurations, luggage capacity, pickup arrangements, and complete fare quotations. Personalised booking assistance helps families, corporate travellers, and tourists select convenient transportation matching their airport travel preferences."
    },
    {
      name: "Cheap Online Cab Booking Navi Mumbai Airport",
      description:
        "Explore budget-friendly airport cab booking enquiries for transportation from Panvel, Ulwe, Kharghar, Vashi, Nerul, and surrounding destinations. Compare suitable vehicle rental quotations according to travel distance, passenger requirements, airport pickup charges, and preferred transportation budgets."
    },
    {
      name: "24x7 Online Cab Booking Navi Mumbai Airport",
      description:
        "Coordinate airport transportation for changing flight schedules, late-night arrivals, and early morning departures through advance booking enquiries. Share your preferred travel time, passenger details, and destination information to confirm suitable chauffeur-driven transportation availability for your journey."
    },
    {
      name: "Airport Pickup Online Cab Booking Navi Mumbai",
      description:
        "Continue your onward journey after landing at Navi Mumbai International Airport with prearranged pickup transportation. Provide your flight information, arrival schedule, permitted airport meeting location, passenger count, and luggage requirements to coordinate suitable destination transfers."
    },
    {
      name: "Online Airport Transfer Navi Mumbai",
      description:
        "Connect Navi Mumbai International Airport with residential societies, hotels, railway stations, corporate offices, and outstation destinations through online airport transfer enquiries. Flexible transportation packages accommodate local journeys, one-way transfers, family vacations, and scheduled professional transportation."
    },
    {
      name: "Book Cab Online Navi Mumbai Airport",
      description:
        "Arrange your upcoming airport journey conveniently with online cab booking assistance from DK Tours & Travels. Explore Swift Dzire, Hyundai Aura, Ertiga, Kia Carens, Innova Crysta, and Tempo Traveller rental options according to your passenger requirements."
    }
  ],

  tableData: [
    ["Online Cab Booking Navi Mumbai Airport"],
    ["Navi Mumbai Airport Online Cab Booking"],
    ["Book Cab Online Navi Mumbai Airport"],
    ["Navi Mumbai Airport Cab Booking Online"],
    ["Online Taxi Booking Navi Mumbai Airport"],
    ["Best Online Cab Booking Navi Mumbai Airport"],
    ["Cheap Online Cab Booking Navi Mumbai Airport"],
    ["Reliable Online Cab Booking Navi Mumbai Airport"],
    ["Instant Cab Booking Navi Mumbai Airport"],
    ["Advance Cab Booking Navi Mumbai Airport"],
    ["24x7 Online Cab Booking Navi Mumbai Airport"],
    ["Late Night Online Cab Booking Navi Mumbai Airport"],
    ["Early Morning Online Cab Booking Navi Mumbai Airport"],
    ["Instant Cab Booking Navi Mumbai Airport"],
    ["Best Online Cab Booking Navi Mumbai Airport"],
    ["Cheap Online Cab Booking Navi Mumbai Airport"],
    ["24x7 Online Cab Booking Navi Mumbai Airport"],
    ["Airport Pickup Online Cab Booking Navi Mumbai"],
    ["Online Airport Transfer Navi Mumbai"],
    ["Book Cab Online Navi Mumbai Airport"]
  ],

  whychoose: [
    {
      WhyChooseheading: "Easy And Convenient Online Cab Booking Navi Mumbai Airport",
      WhyChoosedescription:
        "DK Tours & Travels simplifies airport transportation planning through convenient online booking assistance. Share your flight schedule, pickup address, destination details, passenger count, and preferred vehicle category to receive suitable airport transfer quotations before confirming reservations."
    },
    {
      WhyChooseheading: "Instant And Advance Navi Mumbai Airport Cab Booking Assistance",
      WhyChoosedescription:
        "Choose advance reservations for scheduled airport journeys or submit short-notice booking enquiries when immediate transportation is required. Flexible booking assistance helps coordinate suitable vehicle availability, passenger requirements, pickup instructions, and preferred airport travel schedules."
    },
    {
      WhyChooseheading: "Multiple Sedan SUV Ertiga Kia Carens Innova Crysta And Tempo Traveller Options",
      WhyChoosedescription:
        "Select airport transportation according to your passenger count, luggage capacity, and comfort preferences. Explore economical Swift Dzire and Hyundai Aura sedans, spacious Ertiga and Kia Carens vehicles, premium Innova Crysta, and Tempo Traveller rental options."
    },
    {
      WhyChooseheading: "Affordable Online Airport Cab Booking With Transparent Fare Quotations",
      WhyChoosedescription:
        "Manage your airport transportation budget by reviewing detailed fare quotations before confirming bookings. Compare vehicle categories, journey distance, applicable airport pickup charges, highway tolls, parking expenses, waiting charges, and additional driver allowances for your planned journey."
    },
    {
      WhyChooseheading: "24x7 Online Cab Booking Enquiries For Early Morning And Late Night Flights",
      WhyChoosedescription:
        "Arrange airport transportation according to your preferred flight schedule, including early morning departures and late-night arrivals. Advance booking enquiries help confirm suitable vehicle and driver availability, passenger requirements, pickup locations, and convenient onward transportation arrangements."
    },
    {
      WhyChooseheading: "Convenient Airport Pickup And Drop Across Mumbai Navi Mumbai Thane And Pune",
      WhyChoosedescription:
        "Book doorstep airport transportation from residential societies, hotels, corporate offices, and accessible commercial destinations across Mumbai, Navi Mumbai, Thane, Pune, and Nashik. Personalised pickup arrangements accommodate local airport transfers and comfortable long-distance outstation journeys."
    },
    {
      WhyChooseheading: "Dedicated Online Airport Cab Booking For Corporate Family And Group Travel",
      WhyChoosedescription:
        "Simplify airport transportation for corporate executives, business delegates, family passengers, senior citizens, and travelling groups. Suitable chauffeur-driven rental arrangements accommodate executive hotel transfers, business appointments, family vacations, wedding guests, and coordinated group airport transportation."
    },
    {
      WhyChooseheading: "Reliable Online Airport Transfer Service With Flexible One Way And Round Trip Packages",
      WhyChoosedescription:
        "Choose airport transfer arrangements that complement your travel itinerary and return flight schedule. Explore direct one-way transportation, complete round-trip packages, local airport pickups, outstation destination drops, and personalised chauffeur-driven journeys according to agreed rental conditions."
    }
  ]
};

const faqData = [
  {
    question: "How does Online Cab Booking Navi Mumbai Airport simplify travel?",
    answer: "Pune Taxi Service enables advance cab booking enquiries for airport pickups, scheduled departures, intercity transfers, and personalised travel requirements.",
  },
  {
    question: "Can passengers reserve an airport taxi before boarding their flight?",
    answer: "Advance online reservations help passengers coordinate arrival pickups, preferred vehicles, luggage requirements, and onward transportation.",
  },
  {
    question: "Which destinations are covered through Navi Mumbai Airport online taxi booking?",
    answer: "Transfer enquiries cover Pune, Thane, Mumbai, Nashik, Shirdi, Alibaug, Panvel, Kharghar, and other regional destinations.",
  },
  {
    question: "Need an economical cab for your upcoming airport departure?",
    answer: "Swift Dzire, Hyundai Aura, and Toyota Etios are practical sedan options for budget-conscious passengers carrying moderate luggage.",
  },
  {
    question: "Is online booking possible for large passenger groups?",
    answer: "Innova Crysta, Kia Carens, Tempo Traveller, and Force Urbania rental enquiries accommodate different group sizes and transportation needs.",
  },
  {
    question: "Will passengers receive fare information before confirming an airport taxi?",
    answer: "Customers can request quotations covering destination distance, vehicle category, airport parking, toll charges, and applicable waiting expenses.",
  },
  {
    question: "Can an online airport cab reservation be modified?",
    answer: "Changes to pickup timings, destination addresses, or vehicle preferences depend on availability and applicable reservation conditions.",
  },
  {
    question: "Does online taxi booking accommodate corporate airport transportation?",
    answer: "Business travellers can request scheduled executive pickups, hotel transfers, conference transportation, and direct transfers to industrial locations.",
  },
  {
    question: "Are advance reservations recommended during festive travel periods?",
    answer: "Early online booking helps coordinate preferred vehicles and departure schedules during holidays, festivals, weekends, and peak travel periods.",
  },
  {
    question: "What information should passengers enter when booking an airport cab online?",
    answer: "Submit your flight details, travel date, pickup location, destination address, contact number, and vehicle preference to Pune Taxi Service.",
  },
];

const testimonials = [
  {
    id: 1,
    name: "Mr. Abhishek Vengurlekar",
    feedback: "Arranging transportation before my flight helped simplify my onward journey to Pune. The online airport cab booking option suited my schedule.",
    rating: 5,
  },
  {
    id: 2,
    name: "Mrs. Pranali Gupte",
    feedback: "Finding a spacious vehicle for our family airport transfer was important. Pune Taxi Service explained suitable cars and advance reservation arrangements.",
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
  "name": "Online Cab Booking Navi Mumbai Airport",
  "image": "https://www.dktourstravels.com/assets/images/online-cab-booking-navi-mumbai-airport.webp",
  "description": "Reserve your airport transportation conveniently with Online Cab Booking Navi Mumbai Airport from DK Tours & Travels. Our advance taxi reservation services for airport pickups and intercity transfers offer flexible travel options for families, corporate employees and individual passengers. Select from Swift Dzire, Ertiga, Toyota Rumion, Kia Carens and Innova Crysta for comfortable journeys. Arrange doorstep pickups, professional drivers, convenient departure schedules and affordable transportation to Mumbai, Thane, Pune, Nashik and other outstation destinations.",
  "brand": {
    "@type": "Brand",
    "name": "DK Tours & Travels"
  },
  "aggregateRating": {
    "@type": "AggregateRating",
    "ratingValue": "4.8",
    "ratingCount": "20746"
  },
  "offers": {
    "@type": "Offer",
    "priceCurrency": "INR",
    "availability": "https://schema.org/InStock",
    "url": "https://www.dktourstravels.com/online-cab-booking-navi-mumbai-airport"
  }
};







  return (
    <div>
<Helmet>
  <title>Online Cab Booking Navi Mumbai Airport | Advance Taxi Reservation Services for Airport Pickups and Intercity Transfers | +91 7498222026</title>

  <meta
    name="description"
    content="Choose Online Cab Booking Navi Mumbai Airport with DK Tours & Travels for advance taxi reservations, convenient airport pickups and intercity transfers. Call +91 7498222026."
  />

  <meta
    name="keywords"
    content="Online Cab Booking Navi Mumbai Airport, Navi Mumbai Airport Online Cab Booking, Book Cab Online Navi Mumbai Airport, Navi Mumbai Airport Cab Booking Online, Online Taxi Booking Navi Mumbai Airport, Best Online Cab Booking Navi Mumbai Airport, Cheap Cab Booking Navi Mumbai Airport, Advance Airport Taxi Reservation"
  />

  <link
    rel="canonical"
    href="https://www.dktourstravels.com/online-cab-booking-navi-mumbai-airport"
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
              <img src='/images/keyword/87.jpg' alt='img' className='img-fluid' />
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

export default Onlinecabbookingnavimumbai;