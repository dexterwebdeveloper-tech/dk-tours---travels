import BusRatesTable from './BusRatesTable';
import './smallkey.css';
import { Helmet } from 'react-helmet';
import FaqSection from './FAQKeyword';
import FleetHighway from './FleetHighway';
import ContactShowcase from './phoneToWhatsApp';
import TestimonialSectionKeyword from './TestimonialSectionKeyword';

function Cabserviceintaloja() {

const cardData = {
  keyword: "Cab Service in Taloja",

  headingDescription:
    "DK Tours & Travels provides convenient Cab Service in Taloja for industrial professionals, corporate employees, residential passengers, and families planning local or outstation journeys. Whether travelling to Taloja MIDC, attending business meetings, catching a flight, or organising a weekend holiday, choose comfortable chauffeur-driven transportation according to your requirements. Available vehicle categories include Swift Dzire, Hyundai Aura, Ertiga, Kia Carens, and Innova Crysta. Arrange pickups from Taloja Phase 1, Phase 2, Pendhar, and surrounding residential locations. Explore corporate transportation, airport transfers, one-way drops, round-trip journeys, and customised outstation packages with convenient booking assistance and transparent rental quotations.",

  topPlaces: [
    {
      title: "Malshej Ghat",
      description:
        "Experience the breathtaking mountain landscapes of Malshej Ghat, featuring seasonal waterfalls, misty valleys, and scenic viewpoints. Private cab journeys suit nature lovers, photography enthusiasts, families, and weekend travellers looking for a refreshing escape."
    },
    {
      title: "Shirdi",
      description:
        "Plan a peaceful pilgrimage to Shri Sai Baba Samadhi Mandir with comfortable transportation from Taloja. Customised cab packages help families and senior citizens organise temple visits, accommodation transfers, and additional religious excursions to nearby destinations."
    },
    {
      title: "Pune",
      description:
        "Connect Taloja with Pune's technology parks, educational institutions, commercial establishments, and industrial areas. Dedicated intercity transportation supports corporate appointments, employee travel, family visits, student journeys, and convenient transfers to Hinjewadi, Kharadi, and Pimpri Chinchwad."
    },
    {
      title: "Alibaug",
      description:
        "Enjoy Alibaug's beautiful beaches, coastal resorts, historic forts, and relaxing seaside atmosphere. Personalised outstation cab packages suit family holidays, corporate outings, romantic getaways, and weekend sightseeing excursions along Maharashtra's Konkan coastline."
    },
    {
      title: "Nashik",
      description:
        "Discover Nashik's spiritual attractions, historical landmarks, vineyards, and commercial establishments through comfortable intercity transportation. Private cab packages support business appointments, family visits, temple pilgrimages, and sightseeing around Panchavati and Pandavleni Caves."
    },
    {
      title: "Mahabaleshwar",
      description:
        "Escape into Mahabaleshwar's scenic valleys, strawberry plantations, refreshing viewpoints, and peaceful mountain surroundings. Flexible cab arrangements allow families and couples to explore Venna Lake, Mapro Garden, Arthur's Seat, and neighbouring Panchgani."
    },
    {
      title: "Daman",
      description:
        "Explore Daman's coastal attractions, beautiful beaches, historic Portuguese architecture, and relaxing holiday resorts. Dedicated outstation transportation suits family vacations, weekend escapes, corporate outings, and sightseeing journeys to nearby Vapi and Silvassa."
    },
    {
      title: "Goa",
      description:
        "Experience an enjoyable road trip to Goa's beautiful beaches, heritage churches, colourful markets, and tropical resorts. Customised cab packages accommodate family vacations, honeymoon journeys, corporate outings, and extended sightseeing across North and South Goa."
    },
    {
      title: "Bhimashankar",
      description:
        "Visit the sacred Bhimashankar Jyotirlinga Temple surrounded by the lush forests of the Western Ghats. Comfortable pilgrimage transportation suits devotees, senior citizens, family groups, and travellers planning additional sightseeing around the scenic mountain region."
    },
    {
      title: "Kolhapur",
      description:
        "Discover Kolhapur's cultural heritage, famous Mahalaxmi Temple, traditional cuisine, and historical attractions. Private cab transportation supports religious pilgrimages, corporate appointments, family holidays, and sightseeing visits to Panhala Fort and Jyotiba Temple."
    }
  ],

  services: [
    {
      name: "Cab Service in Taloja",
      description:
        "DK Tours & Travels offers cab service in Taloja for industrial employees, corporate professionals, residential passengers, and families. Choose suitable chauffeur-driven vehicles for local transportation, airport connections, business appointments, and comfortable outstation journeys."
    },
    {
      name: "Taloja Cab Booking",
      description:
        "Organise your next journey through convenient Taloja cab booking assistance. Share your pickup address, destination, travel date, passenger count, and preferred vehicle category to receive a customised transportation quotation for local, corporate, or outstation travel."
    },
    {
      name: "Taxi Service in Taloja",
      description:
        "Travel conveniently between Taloja residential sectors, industrial establishments, commercial areas, and neighbouring locations with private taxi transportation. Flexible rental packages support shopping visits, medical appointments, railway station transfers, office commutes, and family outings."
    },
    {
      name: "Best Cab Service Taloja",
      description:
        "When comparing the best cab service in Taloja, consider vehicle comfort, suitable passenger capacity, transparent quotations, and convenient pickup arrangements. DK Tours & Travels assists customers in exploring transportation options according to their individual travel requirements."
    },
    {
      name: "Taloja Taxi Booking Online",
      description:
        "Arrange transportation conveniently through Taloja taxi booking online assistance. Provide your preferred pickup location, destination address, departure schedule, passenger requirements, and vehicle preferences to explore suitable local taxi, airport transfer, and outstation rental packages."
    },
    {
      name: "Affordable Taxi Service Taloja",
      description:
        "Explore affordable taxi service options in Taloja for personal and professional transportation requirements. Compare economical sedan rentals, practical MPV packages, journey distances, booking durations, one-way transfers, and applicable additional expenses before confirming reservations."
    },
    {
      name: "24 Hour Cab Service Taloja",
      description:
        "Early morning industrial shifts, late-night departures, and scheduled airport journeys require convenient transportation planning. Enquire about Taloja cab availability for your preferred travel timings, with advance reservations helping coordinate suitable vehicles and driver arrangements."
    },
    {
      name: "Taloja Outstation Cab Service",
      description:
        "Plan journeys beyond Navi Mumbai with Taloja outstation cab service from DK Tours & Travels. Customised rental packages support travel to Pune, Goa, Nashik, Shirdi, Mahabaleshwar, Kolhapur, and other destinations for business visits, holidays, and pilgrimages."
    },
    {
      name: "Taloja Airport Taxi Booking",
      description:
        "Coordinate convenient airport transportation from Taloja to Mumbai International Airport and Navi Mumbai International Airport. Advance taxi booking helps organise passenger luggage, flight schedules, preferred departure timings, vehicle selection, and designated terminal transfers."
    },
    {
      name: "Taloja to Mumbai Airport Cab",
      description:
        "Reach Chhatrapati Shivaji Maharaj International Airport directly from Taloja with private chauffeur-driven transportation. Suitable cab rentals support industrial professionals, corporate executives, domestic passengers, international travellers, and families requiring convenient airport pickup and drop arrangements."
    },
    {
      name: "Taloja Car Rental with Driver",
      description:
        "Make business travel, family outings, and sightseeing more convenient with Taloja car rental with driver arrangements. Select suitable vehicles for scheduled appointments, local transportation, airport transfers, intercity journeys, and extended outstation travel itineraries."
    },
    {
      name: "Taloja One Way Cab",
      description:
        "Choose direct destination transportation without arranging an immediate return journey through Taloja one-way cab packages. Flexible rental arrangements suit airport drops, corporate appointments, residential relocations, educational journeys, family visits, and intercity transfers."
    },
    {
      name: "Taloja Round Trip Taxi",
      description:
        "Organise onward and return transportation together with Taloja round-trip taxi packages. Customised arrangements support family holidays, industrial visits, business meetings, religious pilgrimages, overnight accommodation stops, sightseeing excursions, and scheduled return journeys."
    },
    {
      name: "Taloja Industrial Area Cab Service",
      description:
        "Simplify employee and professional transportation with Taloja industrial area cab service enquiries. Dedicated rental arrangements support factory visits, shift-based employee travel, vendor meetings, industrial inspections, business appointments, and transportation requirements around Taloja MIDC."
    },
    {
      name: "Taloja Corporate Cab Booking",
      description:
        "Coordinate professional transportation through Taloja corporate cab booking assistance from DK Tours & Travels. Customised enquiries support employee pickup and drop, executive transfers, corporate meetings, industrial visits, client appointments, and scheduled business journeys."
    },
    {
      name: "Taloja Innova Cab Service",
      description:
        "Choose Toyota Innova or Innova Crysta for spacious seating and comfortable long-distance transportation from Taloja. These versatile MPVs suit corporate executives, family groups, industrial visitors, airport passengers, and travellers planning extended road journeys."
    },
    {
      name: "Taloja Ertiga Taxi Rental",
      description:
        "Maruti Suzuki Ertiga offers practical passenger seating for families, small groups, and employee transportation requirements. Explore Taloja Ertiga taxi rental packages for airport transfers, corporate journeys, residential pickups, and comfortable outstation road trips."
    },
    {
      name: "Taloja Swift Dzire Cab",
      description:
        "Choose Swift Dzire for economical sedan transportation from Taloja. This practical vehicle suits individual passengers, couples, working professionals, and small families requiring convenient industrial area pickups, airport drops, business appointments, and private intercity journeys."
    },
    {
      name: "Taloja Taxi Fare",
      description:
        "Plan transportation expenses by requesting detailed Taloja taxi fare quotations. Rental estimates depend on vehicle selection, journey distance, pickup location, booking duration, highway tolls, parking expenses, driver allowances, and applicable additional travel charges."
    },
    {
      name: "Taloja Cab Service Near Me",
      description:
        "Searching for convenient cab service near Taloja? DK Tours & Travels assists passengers with transportation enquiries around Taloja MIDC, Phase 1, Phase 2, Pendhar, and neighbouring residential locations for local journeys, airport transfers, and outstation travel."
    }
  ],

  tableData: [
    ["Cab Service in Taloja"],
    ["Taloja Cab Booking"],
    ["Taxi Service in Taloja"],
    ["Best Cab Service Taloja"],
    ["Taloja Taxi Booking Online"],
    ["Affordable Taxi Service Taloja"],
    ["24 Hour Cab Service Taloja"],
    ["Taloja Outstation Cab Service"],
    ["Taloja Airport Taxi Booking"],
    ["Taloja to Mumbai Airport Cab"],
    ["Taloja Car Rental with Driver"],
    ["Taloja One Way Cab"],
    ["Taloja Round Trip Taxi"],
    ["Taloja Industrial Area Cab Service"],
    ["Taloja Corporate Cab Booking"],
    ["Taloja Innova Cab Service"],
    ["Taloja Ertiga Taxi Rental"],
    ["Taloja Swift Dzire Cab"],
    ["Taloja Taxi Fare"],
    ["Taloja Cab Service Near Me"]
  ],

  whychoose: [
    {
      WhyChooseheading: "Comfortable And Affordable Cab Service In Taloja",
      WhyChoosedescription:
        "DK Tours & Travels assists passengers with suitable transportation for industrial commutes, professional appointments, airport connections, and family holidays. Flexible rental packages accommodate individual travellers, corporate executives, residential passengers, senior citizens, and extended outstation travel requirements."
    },
    {
      WhyChooseheading: "Convenient Doorstep Cab Pickup Across Taloja And Nearby Locations",
      WhyChoosedescription:
        "Choose convenient pickup locations around Taloja Phase 1, Phase 2, Pendhar, Taloja MIDC, and neighbouring residential sectors. Advance reservations help coordinate employee transportation, factory visits, office transfers, residential pickups, and preferred departure schedules."
    },
    {
      WhyChooseheading: "Multiple AC Sedan SUV Swift Dzire Ertiga Kia Carens And Innova Crysta Options",
      WhyChoosedescription:
        "Select appropriate vehicles according to passenger capacity, luggage requirements, journey distance, and comfort preferences. Explore economical Swift Dzire and Hyundai Aura sedans, practical Ertiga and Kia Carens MPVs, and premium Innova Crysta rental options."
    },
    {
      WhyChooseheading: "Transparent Taloja Taxi Fare And Budget Friendly Cab Rental Charges",
      WhyChoosedescription:
        "Make informed transportation decisions with detailed rental quotations before confirming your booking. Review vehicle charges, journey distances, rental durations, highway tolls, parking expenses, applicable driver allowances, and package inclusions according to your preferred itinerary."
    },
    {
      WhyChooseheading: "Dedicated Taloja Corporate Cab Service For Industrial And Business Transportation",
      WhyChoosedescription:
        "Support professional transportation requirements around Taloja MIDC and surrounding industrial establishments. Customised corporate cab enquiries accommodate employee pickup and drop, factory visits, executive transfers, client meetings, industrial inspections, and scheduled business appointments."
    },
    {
      WhyChooseheading: "Flexible Taloja One Way Round Trip And Outstation Cab Packages",
      WhyChoosedescription:
        "Organise transportation according to your destination, travel duration, and return requirements. Explore direct one-way transfers, round-trip holidays, religious pilgrimages, corporate outings, and multi-day sightseeing journeys to Pune, Goa, Nashik, Shirdi, and other destinations."
    },
    {
      WhyChooseheading: "Convenient Mumbai Airport And Navi Mumbai Airport Taxi Transfers From Taloja",
      WhyChoosedescription:
        "Prepare for domestic and international flights with dedicated airport cab arrangements from Taloja. Advance reservations help coordinate transportation to Mumbai International Airport or Navi Mumbai International Airport, including passenger luggage, flight schedules, pickup timings, and terminal transfers."
    },
    {
      WhyChooseheading: "Easy Online Taloja Cab Booking And Personalised Travel Assistance",
      WhyChoosedescription:
        "Arrange your upcoming local, corporate, or outstation journey through convenient online booking assistance with DK Tours & Travels. Provide your pickup address, travel dates, passenger count, preferred vehicle, destination details, and return requirements to receive customised rental quotations."
    }
  ]
};


const faqData = [
  {
    question: "What transportation options are available through Cab Service in Taloja?",
    answer: "Pune Taxi Service offers private cab rentals for industrial visits, employee commuting, airport transfers, family outings, and outstation journeys.",
  },
  {
    question: "Working at Taloja MIDC and need regular transportation?",
    answer: "Customised corporate cab arrangements can accommodate factory employees, business meetings, industrial inspections, and scheduled shift transfers.",
  },
  {
    question: "Which residential areas are covered for Taloja taxi pickups?",
    answer: "Pickup enquiries include Taloja Phase 1, Phase 2, Panchanand, Navade, Koynavale, and nearby residential locations.",
  },
  {
    question: "Can companies arrange monthly cab rentals for their employees?",
    answer: "Monthly transportation packages can be discussed according to workforce size, office timings, pickup routes, and preferred vehicle categories.",
  },
  {
    question: "Is a direct taxi available from Taloja to Pune?",
    answer: "One-way and round-trip cab enquiries cover Hinjewadi, Wakad, Baner, Kharadi, Pimpri Chinchwad, and other Pune destinations.",
  },
  {
    question: "Which vehicles are suitable for family travel from Taloja?",
    answer: "Swift Dzire, Ertiga, Kia Carens, and Innova Crysta offer different seating arrangements for local and long-distance journeys.",
  },
  {
    question: "Planning an airport transfer from Taloja?",
    answer: "Passengers can arrange advance cab pickups for Mumbai International Airport and Navi Mumbai International Airport according to flight schedules.",
  },
  {
    question: "Could Taloja residents hire cabs for weekend sightseeing?",
    answer: "Popular getaway destinations include Lonavala, Matheran, Karjat, Alibaug, Kashid, and Bhandardara.",
  },
  {
    question: "Are group transportation arrangements available for corporate outings?",
    answer: "Tempo Traveller, Force Urbania, and Mini Bus rental enquiries accommodate employee picnics, team outings, and corporate events.",
  },
  {
    question: "How can passengers obtain a Taloja cab rental quotation?",
    answer: "Share your pickup address, destination, journey date, passenger count, and vehicle preference with Pune Taxi Service.",
  },
];

const testimonials = [
  {
    id: 1,
    name: "Mr. Nilesh Patil",
    feedback: "Factory inspections around Taloja MIDC required reliable daily transportation. The customised cab rental option suited my work schedule.",
    rating: 5,
  },
  {
    id: 2,
    name: "Mrs. Manisha Gharat",
    feedback: "Our family wanted a comfortable weekend trip to Matheran. Pune Taxi Service explained suitable vehicles and convenient outstation packages.",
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
  "name": "Cab Service in Taloja",
  "image": "https://www.dktourstravels.com/assets/images/cab-service-in-taloja.webp",
  "description": "Meeting daily transportation needs becomes easier with Cab Service in Taloja from DK Tours & Travels. Our specialized car rental packages for industrial employee transportation and residential outstation travel feature Swift Dzire, Ertiga, Toyota Rumion, Kia Carens and Innova Crysta. Arrange convenient pickups from Taloja MIDC, Taloja Phase 1, Phase 2 and nearby residential areas. Choose professional drivers, comfortable airport transfers and flexible one-way or round-trip bookings to Pune, Nashik, Shirdi, Goa and Kolhapur.",
  "brand": {
    "@type": "Brand",
    "name": "DK Tours & Travels"
  },
  "aggregateRating": {
    "@type": "AggregateRating",
    "ratingValue": "4.8",
    "ratingCount": "19736"
  },
  "offers": {
    "@type": "Offer",
    "priceCurrency": "INR",
    "availability": "https://schema.org/InStock",
    "url": "https://www.dktourstravels.com/cab-service-in-taloja"
  }
};




  return (
    <div>

<Helmet>
  <title>Cab Service in Taloja | Specialized Car Rental Packages for Industrial Employee Transportation and Residential Outstation Travel | +91 7498222026</title>

  <meta
    name="description"
    content="Book Cab Service in Taloja with DK Tours & Travels for industrial employee transportation, airport transfers and affordable outstation car rentals. Call +91 7498222026."
  />

  <meta
    name="keywords"
    content="Cab Service in Taloja, Taloja Cab Booking, Taxi Service in Taloja, Best Cab Service Taloja, Taloja Taxi Booking Online, Taloja Outstation Cab Service, Taloja Airport Taxi Booking, Taloja MIDC Car Rental"
  />

  <link
    rel="canonical"
    href="https://www.dktourstravels.com/cab-service-in-taloja"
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
              <img src='/images/keyword/130.jpg' alt='img' className='img-fluid' />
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

export default Cabserviceintaloja;