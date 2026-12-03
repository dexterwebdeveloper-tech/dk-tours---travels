import BusRatesTable from './BusRatesTable';
import './smallkey.css';
import { Helmet } from 'react-helmet';
import FaqSection from './FAQKeyword';
import FleetHighway from './FleetHighway';
import ContactShowcase from './phoneToWhatsApp';
import TestimonialSectionKeyword from './TestimonialSectionKeyword';

function Roundtripcabnavimumbai() {


const cardData = {
  keyword: "Round Trip Cab Navi Mumbai",

  headingDescription:
    "Planning an outstation journey with a convenient return to your original pickup location? DK Tours & Travels offers Round Trip Cab Navi Mumbai packages for family vacations, corporate meetings, religious pilgrimages, and weekend getaways. Choose comfortable Swift Dzire, Ertiga, Kia Carens, Innova Crysta, and Tempo Traveller rental options according to your travel requirements. Enjoy doorstep pickup arrangements from Vashi, Nerul, Kharghar, Panvel, Belapur, and surrounding locations. Flexible same-day return journeys, multi-day outstation packages, customised sightseeing itineraries, transparent taxi fare quotations, and convenient online booking assistance help make your round-trip transportation comfortable and economical.",

  topPlaces: [
    {
      title: "Mahabaleshwar",
      description:
        "Plan a refreshing round-trip holiday to Mahabaleshwar and explore beautiful mountain viewpoints, strawberry farms, Venna Lake, and Mapro Garden. Flexible cab packages accommodate family vacations, resort stays, local sightseeing, and comfortable return transportation to Navi Mumbai."
    },
    {
      title: "Shirdi",
      description:
        "Visit Shri Sai Baba Samadhi Mandir with dedicated round-trip cab transportation from Navi Mumbai. Customised pilgrimage itineraries accommodate Dwarkamai, Gurusthan, Sai Baba Chavadi, and optional Shani Shingnapur visits before returning to your original pickup location."
    },
    {
      title: "Lonavala",
      description:
        "Escape to Lonavala for a refreshing weekend or same-day return journey. Explore Tiger Point, Karla Caves, Bhushi Dam, scenic valleys, and nearby Khandala attractions with flexible private cab transportation according to weather conditions and available travel time."
    },
    {
      title: "Alibaug",
      description:
        "Enjoy a relaxing coastal getaway to Alibaug with round-trip cab transportation from Navi Mumbai. Discover Nagaon Beach, Kihim Beach, Kolaba Fort, and peaceful seaside resorts through customised family picnic packages and flexible return travel arrangements."
    },
    {
      title: "Pune",
      description:
        "Arrange convenient round-trip transportation to Pune for corporate meetings, educational visits, family functions, and business appointments. Flexible cab rental packages accommodate Hinjewadi, Kharadi, Hadapsar, Baner, Pimpri Chinchwad, and other prominent destinations with coordinated return journeys."
    },
    {
      title: "Bhimashankar",
      description:
        "Seek divine blessings at Bhimashankar Jyotirlinga Temple amidst the beautiful Sahyadri mountains. Round-trip pilgrimage cab arrangements accommodate family devotees, senior citizens, scheduled rest breaks, temple darshan, and comfortable return transportation according to your preferred religious itinerary."
    },
    {
      title: "Dapoli",
      description:
        "Discover Dapoli's peaceful beaches, coconut plantations, coastal villages, and scenic Konkan landscapes. Multi-day round-trip cab packages accommodate family holidays, resort accommodation, Murud Beach, Karde Beach, and nearby sightseeing destinations before your return to Navi Mumbai."
    },
    {
      title: "Trimbakeshwar",
      description:
        "Experience a spiritually enriching pilgrimage to Trimbakeshwar Jyotirlinga Temple near Nashik. Customised round-trip transportation accommodates temple darshan, Panchavati sightseeing, Ramkund visits, and optional religious excursions according to your family's preferred travel duration and devotional requirements."
    },
    {
      title: "Kolhapur",
      description:
        "Explore Kolhapur's spiritual heritage, traditional culture, and historical attractions with comfortable round-trip cab transportation. Personalised itineraries accommodate Mahalaxmi Ambabai Temple, Jyotiba Temple, Rankala Lake, Panhala Fort, and nearby sightseeing destinations during extended family journeys."
    },
    {
      title: "Goa",
      description:
        "Make your coastal vacation memorable with multi-day round-trip cab transportation from Navi Mumbai to Goa. Explore North Goa beaches, South Goa resorts, historical churches, coastal forts, and cultural attractions with flexible sightseeing and coordinated return travel arrangements."
    }
  ],

  services: [
    {
      name: "Round Trip Cab Navi Mumbai",
      description:
        "DK Tours & Travels offers round-trip cab transportation from Navi Mumbai for family vacations, corporate appointments, religious pilgrimages, and outstation journeys. Flexible rental packages accommodate destination visits, scheduled sightseeing, overnight stays, and convenient return transportation."
    },
    {
      name: "Navi Mumbai Round Trip Taxi",
      description:
        "Enjoy convenient private taxi transportation for journeys that require a return to Navi Mumbai. Choose suitable sedan and MPV rental options for business meetings, family functions, weekend holidays, spiritual tours, and personalised multi-day outstation itineraries."
    },
    {
      name: "Round Trip Taxi Service in Navi Mumbai",
      description:
        "Simplify your complete travel itinerary with round-trip taxi services in Navi Mumbai. Chauffeur-driven transportation arrangements accommodate preferred departure schedules, multiple destination visits, passenger requirements, luggage capacity, and coordinated return journeys according to agreed rental conditions."
    },
    {
      name: "Round Trip Cab Service Navi Mumbai",
      description:
        "Experience comfortable round-trip cab transportation connecting Navi Mumbai with popular destinations across Maharashtra and neighbouring states. Customised travel packages accommodate corporate visits, family vacations, pilgrimage tours, coastal holidays, hill station sightseeing, and extended interstate journeys."
    },
    {
      name: "Book Round Trip Cab Navi Mumbai",
      description:
        "Reserve suitable round-trip cab transportation before your scheduled departure with DK Tours & Travels. Share your pickup address, destination details, travel dates, passenger count, preferred vehicle category, and return schedule to receive personalised rental quotations."
    },
    {
      name: "Private Round Trip Taxi Navi Mumbai",
      description:
        "Choose dedicated private round-trip taxi transportation for greater flexibility throughout your journey. Travel with family members, colleagues, or friends while coordinating preferred sightseeing destinations, meal stops, rest breaks, overnight accommodation, and return schedules without shared passenger arrangements."
    },
    {
      name: "Best Round Trip Cab Service in Navi Mumbai",
      description:
        "Selecting the best round-trip cab service involves reviewing vehicle condition, passenger comfort, driver arrangements, itinerary flexibility, and fare transparency. Compare suitable transportation packages according to your travel duration, destination requirements, passenger count, and expected budget."
    },
    {
      name: "Affordable Round Trip Cab Navi Mumbai",
      description:
        "Manage your outstation transportation expenses with affordable round-trip cab rental enquiries from Navi Mumbai. Explore economical Swift Dzire, Hyundai Aura, Ertiga, and other suitable vehicle options according to passenger requirements, travel distance, and booking duration."
    },
    {
      name: "Reliable Round Trip Taxi Navi Mumbai",
      description:
        "Plan a well-organised round-trip journey by confirming pickup schedules, vehicle availability, driver arrangements, destination addresses, and return timings beforehand. DK Tours & Travels assists passengers with advance taxi reservations, personalised itinerary planning, and detailed transportation quotations."
    },
    {
      name: "Round Trip Cab Navi Mumbai Fare",
      description:
        "Understand your expected round-trip cab fare before confirming transportation reservations. Rental expenses depend on vehicle category, total journey distance, booking duration, minimum kilometre conditions, sightseeing requirements, highway tolls, parking charges, and applicable driver allowances."
    },
    {
      name: "Navi Mumbai Round Trip Taxi Charges",
      description:
        "Request detailed Navi Mumbai round-trip taxi charge quotations according to your planned travel itinerary. Review applicable kilometre rates, rental duration, destination visits, waiting charges, highway tolls, parking expenses, and additional allowances before selecting your transportation package."
    },
    {
      name: "Cheapest Round Trip Cab in Navi Mumbai",
      description:
        "Compare complete round-trip cab rental quotations to identify economical transportation options in Navi Mumbai. Consider vehicle category, passenger seating, total travel distance, booking duration, package inclusions, and applicable additional charges rather than comparing kilometre rates alone."
    },
    {
      name: "Round Trip Cab Booking Navi Mumbai",
      description:
        "Organise your upcoming outstation journey through convenient round-trip cab booking assistance with DK Tours & Travels. Provide your departure date, pickup location, destination address, passenger details, preferred vehicle, sightseeing requirements, and expected return schedule before confirming reservations."
    },
    {
      name: "Navi Mumbai Round Trip Cab Price",
      description:
        "Plan your transportation budget with personalised Navi Mumbai round-trip cab price quotations. Estimated rental expenses depend on vehicle selection, total journey distance, travel duration, overnight requirements, sightseeing preferences, highway tolls, parking charges, and applicable driver allowances."
    },
    {
      name: "One Day Round Trip Cab Navi Mumbai",
      description:
        "Arrange one-day round-trip cab transportation from Navi Mumbai for nearby sightseeing destinations, business appointments, family visits, and religious journeys. Suitable itineraries can include Lonavala, Khandala, Alibaug, and other destinations according to travel distance and available time."
    },
    {
      name: "Same Day Return Cab Navi Mumbai",
      description:
        "Complete your scheduled destination visit and return to Navi Mumbai on the same day with dedicated private cab transportation. Flexible arrangements accommodate corporate meetings, medical appointments, family functions, nearby pilgrimage visits, and short sightseeing excursions where practical."
    },
    {
      name: "Family Round Trip Cab Navi Mumbai",
      description:
        "Enjoy memorable family holidays with comfortable round-trip cab transportation from Navi Mumbai. Spacious Ertiga, Kia Carens, Innova Crysta, and Tempo Traveller rental enquiries accommodate family passengers, senior citizens, children, holiday luggage, and personalised multi-day sightseeing itineraries."
    },
    {
      name: "Corporate Round Trip Taxi Navi Mumbai",
      description:
        "Organise professional transportation for corporate meetings, industrial visits, business conferences, and executive appointments with dedicated round-trip taxi arrangements. Flexible rental packages accommodate business travellers visiting Pune, Nashik, Mumbai, Thane, and surrounding industrial or commercial destinations."
    },
    {
      name: "Doorstep Pickup Round Trip Cab Navi Mumbai",
      description:
        "Begin your round-trip journey with convenient doorstep cab pickup arrangements from Vashi, Nerul, Kharghar, Panvel, Belapur, Airoli, Ghansoli, and surrounding Navi Mumbai locations. Advance reservations help coordinate departure schedules, vehicle selection, destination visits, and return transportation."
    }
  ],

  tableData: [
    ["Round Trip Cab Navi Mumbai"],
    ["Navi Mumbai Round Trip Taxi"],
    ["Round Trip Taxi Service in Navi Mumbai"],
    ["Round Trip Cab Service Navi Mumbai"],
    ["Book Round Trip Cab Navi Mumbai"],
    ["Private Round Trip Taxi Navi Mumbai"],
    ["Best Round Trip Cab Service in Navi Mumbai"],
    ["Affordable Round Trip Cab Navi Mumbai"],
    ["Reliable Round Trip Taxi Navi Mumbai"],
    ["Round Trip Cab Navi Mumbai Fare"],
    ["Navi Mumbai Round Trip Taxi Charges"],
    ["Cheapest Round Trip Cab in Navi Mumbai"],
    ["Round Trip Cab Booking Navi Mumbai"],
    ["Navi Mumbai Round Trip Cab Price"],
    ["One Day Round Trip Cab Navi Mumbai"],
    ["Same Day Return Cab Navi Mumbai"],
    ["Family Round Trip Cab Navi Mumbai"],
    ["Corporate Round Trip Taxi Navi Mumbai"],
    ["Doorstep Pickup Round Trip Cab Navi Mumbai"]
  ],

  whychoose: [
    {
      WhyChooseheading: "Comfortable And Affordable Round Trip Cab Service In Navi Mumbai",
      WhyChoosedescription:
        "DK Tours & Travels helps passengers arrange economical round-trip transportation for personal and professional journeys. Flexible cab rental packages accommodate family holidays, corporate appointments, religious pilgrimages, weekend getaways, and comfortable return transportation according to your itinerary."
    },
    {
      WhyChooseheading: "Convenient Doorstep Pickup And Return Drop Across Navi Mumbai",
      WhyChoosedescription:
        "Start your journey from Vashi, Nerul, Kharghar, Panvel, Belapur, Airoli, Ghansoli, and surrounding locations. Advance cab reservations help coordinate preferred departure schedules, passenger requirements, destination visits, and convenient return drops at your agreed location."
    },
    {
      WhyChooseheading: "Multiple AC Sedan SUV Ertiga Innova Crysta And Tempo Traveller Rental Options",
      WhyChoosedescription:
        "Select suitable round-trip transportation according to passenger count, luggage requirements, and comfort preferences. Explore economical Swift Dzire and Hyundai Aura sedans, spacious Ertiga and Kia Carens vehicles, premium Innova Crysta, and group Tempo Traveller rental options."
    },
    {
      WhyChooseheading: "Transparent Round Trip Cab Fare And Affordable Taxi Charges In Navi Mumbai",
      WhyChoosedescription:
        "Manage your transportation budget with detailed round-trip cab quotations before confirming reservations. Review total journey distance, vehicle category, booking duration, minimum kilometre conditions, highway tolls, parking expenses, and applicable driver allowances according to your travel itinerary."
    },
    {
      WhyChooseheading: "Flexible One Day Same Day Return And Multi Day Round Trip Cab Packages",
      WhyChoosedescription:
        "Choose round-trip transportation arrangements that complement your available travel time and destination requirements. Explore same-day return journeys, weekend holidays, extended outstation vacations, multi-day pilgrimage tours, and coordinated return transportation according to practical travel schedules."
    },
    {
      WhyChooseheading: "Customised Round Trip Outstation Cab Packages For Popular Tourist Destinations",
      WhyChoosedescription:
        "Discover popular destinations such as Mahabaleshwar, Shirdi, Lonavala, Goa, Alibaug, Nashik, and Kolhapur with customised round-trip transportation. Flexible itineraries accommodate local sightseeing, religious visits, resort transfers, scheduled rest breaks, and comfortable return journeys to Navi Mumbai."
    },
    {
      WhyChooseheading: "Dedicated Private Round Trip Taxi For Family And Corporate Travel",
      WhyChoosedescription:
        "Organise family vacations, corporate meetings, industrial visits, religious pilgrimages, and special occasions with dedicated private cab transportation. Personalised rental arrangements accommodate passenger seating, luggage requirements, preferred travel schedules, multiple destination visits, and coordinated return transportation."
    },
    {
      WhyChooseheading: "Easy Online Round Trip Cab Booking In Navi Mumbai And Advance Reservations",
      WhyChoosedescription:
        "Reserve your preferred round-trip transportation through convenient online booking assistance with DK Tours & Travels. Share your pickup address, destination details, travel dates, passenger count, preferred vehicle, and expected return schedule to receive personalised rental quotations."
    }
  ]
};


const faqData = [
  {
    question: "What makes Round Trip Cab Navi Mumbai convenient for return journeys?",
    answer: "Pune Taxi Service offers round-trip cab rental options covering onward transportation, destination travel, and scheduled return journeys.",
  },
  {
    question: "Which destinations are popular for round-trip taxi bookings from Navi Mumbai?",
    answer: "Popular destinations include Pune, Shirdi, Nashik, Goa, Mahabaleshwar, Kolhapur, Alibaug, and Ganpatipule.",
  },
  {
    question: "Will the same cab remain available throughout a multi-day holiday?",
    answer: "Dedicated vehicle arrangements can be requested for extended holidays, local sightseeing, overnight stays, and return transportation.",
  },
  {
    question: "Is round-trip cab hire economical compared to separate one-way bookings?",
    answer: "Round-trip packages may offer better value when passengers require continuous transportation and a confirmed return journey.",
  },
  {
    question: "Spending an entire weekend exploring Mahabaleshwar with family?",
    answer: "Customised round-trip packages can accommodate sightseeing across Mahabaleshwar, Panchgani, Mapro Garden, and nearby tourist attractions.",
  },
  {
    question: "Are daily kilometre limits applicable to round-trip rentals?",
    answer: "Minimum daily kilometre requirements depend on the selected vehicle category, rental duration, and agreed package conditions.",
  },
  {
    question: "Can passengers modify their return travel date?",
    answer: "Return schedule modifications may be accommodated subject to vehicle availability, revised rental charges, and booking conditions.",
  },
  {
    question: "Which vehicles suit round-trip journeys with different group sizes?",
    answer: "Choose from Swift Dzire, Hyundai Aura, Ertiga, Kia Carens, Innova Crysta, Tempo Traveller, and Force Urbania.",
  },
  {
    question: "Do round-trip taxi packages include highway and overnight expenses?",
    answer: "Confirm tolls, parking fees, driver allowances, night charges, and additional kilometre expenses before finalising your reservation.",
  },
  {
    question: "How do customers arrange round-trip transportation from Navi Mumbai?",
    answer: "Submit your pickup location, destination, departure date, return schedule, and vehicle preference to Pune Taxi Service for a quotation.",
  },
];

const testimonials = [
  {
    id: 1,
    name: "Mr. Aniket Mokal",
    feedback: "Having one dedicated vehicle for our three-day Nashik holiday was convenient. The round-trip rental package matched our sightseeing plans.",
    rating: 5,
  },
  {
    id: 2,
    name: "Mrs. Prajakta Salgaonkar",
    feedback: "Returning from Shirdi on the same evening was essential. Pune Taxi Service explained suitable round-trip packages within our budget.",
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
  "name": "Round Trip Cab Navi Mumbai",
  "image": "https://www.dktourstravels.com/assets/images/round-trip-cab-navi-mumbai.webp",
  "description": "Travel to your favourite destinations and return comfortably with Round Trip Cab Navi Mumbai from DK Tours & Travels. Our flexible return journey car rental packages for multi-day outstation tours feature Swift Dzire, Ertiga, Toyota Rumion, Kia Carens and Innova Crysta. Plan family holidays, business trips and pilgrimage tours to Pune, Shirdi, Nashik, Goa, Mahabaleshwar and Kolhapur. Enjoy professional drivers, convenient doorstep pickups, customized travel itineraries and economical round-trip transportation.",
  "brand": {
    "@type": "Brand",
    "name": "DK Tours & Travels"
  },
  "aggregateRating": {
    "@type": "AggregateRating",
    "ratingValue": "4.8",
    "ratingCount": "18692"
  },
  "offers": {
    "@type": "Offer",
    "priceCurrency": "INR",
    "availability": "https://schema.org/InStock",
    "url": "https://www.dktourstravels.com/round-trip-cab-navi-mumbai"
  }
};


  return (
    <div>


<Helmet>
  <title>Round Trip Cab Navi Mumbai | Flexible Return Journey Car Rental Packages for Multi Day Outstation Tours | +91 7498222026</title>

  <meta
    name="description"
    content="Book Round Trip Cab Navi Mumbai with DK Tours & Travels for flexible return journey car rentals, family holidays and multi-day outstation tours. Call +91 7498222026."
  />

  <meta
    name="keywords"
    content="Round Trip Cab Navi Mumbai, Navi Mumbai Round Trip Taxi, Round Trip Taxi Service in Navi Mumbai, Round Trip Cab Service Navi Mumbai, Book Round Trip Cab Navi Mumbai, Private Round Trip Taxi Navi Mumbai, Best Round Trip Cab Service in Navi Mumbai, Affordable Round Trip Cab Navi Mumbai"
  />

  <link
    rel="canonical"
    href="https://www.dktourstravels.com/round-trip-cab-navi-mumbai"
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
              <img src='/images/keyword/103.jpg' alt='img' className='img-fluid' />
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

export default Roundtripcabnavimumbai;