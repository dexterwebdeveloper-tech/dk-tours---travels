import BusRatesTable from './BusRatesTable';
import './smallkey.css';
import { Helmet } from 'react-helmet';
import FaqSection from './FAQKeyword';
import FleetHighway from './FleetHighway';
import ContactShowcase from './phoneToWhatsApp';
import TestimonialSectionKeyword from './TestimonialSectionKeyword';

function Cabservicturbbhe() {

const cardData = {
  keyword: "Cabs Service Turbhe",

  headingDescription:
    "Whether you need transportation for industrial visits, daily office commutes, airport connections, or family vacations, Cabs Service Turbhe from DK Tours & Travels offers flexible travel solutions. Arrange chauffeur-driven cab pickups from Turbhe MIDC, TTC Industrial Area, APMC Market, Turbhe Railway Station, and surrounding Navi Mumbai locations. Explore Swift Dzire, Hyundai Aura, Ertiga, Kia Carens, and Innova Crysta rental options according to your passenger requirements. Our transportation packages cover corporate travel, Mumbai Airport transfers, one-way journeys, round-trip reservations, and outstation trips to popular destinations with transparent fare quotations and convenient online booking assistance.",

  topPlaces: [
    {
      title: "Mahabaleshwar",
      description:
        "Relax amidst Mahabaleshwar's beautiful mountain landscapes, strawberry plantations, scenic valleys, and refreshing viewpoints. Customised cab packages allow families, couples, and corporate groups to explore Venna Lake, Arthur's Seat, Mapro Garden, and nearby Panchgani attractions."
    },
    {
      title: "Shirdi",
      description:
        "Experience a meaningful spiritual journey to Shri Sai Baba Samadhi Mandir with private transportation from Turbhe. Flexible pilgrimage packages accommodate family devotees, senior citizens, religious groups, accommodation transfers, and additional visits to Shani Shingnapur."
    },
    {
      title: "Pune",
      description:
        "Reach Pune's major industrial establishments, technology parks, educational institutions, and residential neighbourhoods through dedicated intercity transportation. Cab arrangements suit business meetings, manufacturing site visits, corporate appointments, family journeys, and transfers to Chakan MIDC and Hinjewadi."
    },
    {
      title: "Diveagar",
      description:
        "Discover the peaceful coastal surroundings of Diveagar, featuring beautiful sandy beaches, traditional Konkan villages, and lush coconut plantations. Private cab packages suit family vacations, romantic getaways, religious visits, and relaxing weekend excursions along Maharashtra's coastline."
    },
    {
      title: "Trimbakeshwar",
      description:
        "Seek blessings at the sacred Trimbakeshwar Jyotirlinga Temple surrounded by scenic mountain landscapes near Nashik. Personalised pilgrimage transportation supports family devotees, senior citizens, spiritual groups, temple rituals, and optional sightseeing excursions to nearby religious attractions."
    },
    {
      title: "Silvassa",
      description:
        "Explore Silvassa's beautiful gardens, scenic lakes, industrial establishments, and peaceful natural surroundings. Flexible cab transportation suits business professionals, manufacturing industry visitors, family holidaymakers, and travellers planning sightseeing excursions to Dudhni Lake and surrounding destinations."
    },
    {
      title: "Goa",
      description:
        "Enjoy an extended coastal holiday exploring Goa's picturesque beaches, historical churches, vibrant markets, and tropical resorts. Customised outstation transportation accommodates family vacations, corporate team outings, honeymoon journeys, and sightseeing itineraries across North and South Goa."
    },
    {
      title: "Akkalkot",
      description:
        "Embark on a devotional journey to Shri Swami Samarth Temple in Akkalkot with comfortable private transportation. Multi-day pilgrimage packages allow families and religious groups to combine spiritual visits with nearby Solapur, Tuljapur, and Pandharpur destinations."
    },
    {
      title: "Bhandardara",
      description:
        "Experience Bhandardara's tranquil lakes, scenic waterfalls, lush mountain landscapes, and beautiful camping surroundings. Dedicated outstation cab arrangements suit nature enthusiasts, photography groups, family travellers, and corporate teams seeking refreshing weekend retreats away from city life."
    },
    {
      title: "Ahmedabad",
      description:
        "Connect Turbhe with Ahmedabad's prominent business districts, industrial zones, commercial markets, and cultural landmarks. Chauffeur-driven transportation supports corporate meetings, industrial appointments, family visits, and sightseeing excursions to Sabarmati Ashram, Kankaria Lake, and surrounding attractions."
    }
  ],

  services: [
    {
      name: "Cab Service in Turbhe",
      description:
        "DK Tours & Travels offers cab service in Turbhe for industrial employees, business professionals, residential passengers, and family travellers. Choose suitable chauffeur-driven transportation for office commutes, airport transfers, commercial appointments, local journeys, and extended outstation trips."
    },
    {
      name: "Turbhe Cab Booking",
      description:
        "Prepare your transportation arrangements in advance through convenient Turbhe cab booking assistance. Share your residential or industrial pickup address, travel date, destination information, passenger count, and preferred vehicle category to receive a customised rental quotation."
    },
    {
      name: "Taxi Service in Turbhe",
      description:
        "From commercial market visits to important personal appointments, taxi service in Turbhe provides flexible transportation options. Private cab arrangements support APMC Market visits, railway station connections, business meetings, shopping journeys, and residential transfers across Navi Mumbai."
    },
    {
      name: "Best Cab Service Turbhe",
      description:
        "Finding the best cab service in Turbhe requires consideration of passenger comfort, vehicle condition, fare transparency, and booking flexibility. DK Tours & Travels assists customers with suitable transportation choices based on their destination and travel requirements."
    },
    {
      name: "Turbhe Taxi Booking Online",
      description:
        "Organise your next journey through Turbhe taxi booking online assistance without complicated reservation procedures. Provide your pickup location, travel schedule, destination address, passenger requirements, and vehicle preferences to explore suitable local, airport, and outstation packages."
    },
    {
      name: "Affordable Taxi Service Turbhe",
      description:
        "Keep personal and professional transportation expenses manageable with affordable taxi rental enquiries in Turbhe. Compare economical sedan quotations, practical MPV options, journey distances, rental durations, one-way package inclusions, and applicable additional charges before confirming reservations."
    },
    {
      name: "24x7 Cab Service Turbhe",
      description:
        "Industrial shift employees, early morning airport passengers, and late-night travellers can enquire about Turbhe cab availability for their preferred schedules. Advance reservations help coordinate driver arrangements, suitable vehicles, residential pickups, and convenient destination transfers."
    },
    {
      name: "Turbhe Outstation Cab Service",
      description:
        "Explore destinations beyond Navi Mumbai with Turbhe outstation cab service from DK Tours & Travels. Customised rental packages support journeys to Pune, Goa, Nashik, Shirdi, Mahabaleshwar, and Gujarat for business appointments, family vacations, and spiritual pilgrimages."
    },
    {
      name: "Turbhe Airport Taxi Booking",
      description:
        "Plan your airport journey before departure through Turbhe airport taxi booking assistance. Transportation enquiries cover Mumbai International Airport and Navi Mumbai International Airport, with advance coordination of flight schedules, passenger luggage, pickup timings, and terminal transfers."
    },
    {
      name: "Turbhe to Mumbai Airport Cab",
      description:
        "Reach Chhatrapati Shivaji Maharaj International Airport directly from Turbhe with dedicated private cab transportation. Suitable rental arrangements accommodate corporate executives, international visitors, domestic passengers, industrial professionals, and families requiring airport drops according to flight departure schedules."
    },
    {
      name: "Turbhe Car Rental with Driver",
      description:
        "Focus on your professional commitments or personal travel plans while a chauffeur handles the driving. Turbhe car rental with driver packages support industrial inspections, client meetings, family outings, local sightseeing, and customised multi-day outstation journeys."
    },
    {
      name: "Turbhe One Way Cab",
      description:
        "Choose direct one-way transportation from Turbhe when a return reservation is unnecessary. Flexible cab packages accommodate airport drops, industrial appointments, residential relocations, business visits, extended holidays, and convenient intercity destination transfers across Maharashtra and neighbouring states."
    },
    {
      name: "Turbhe Round Trip Taxi",
      description:
        "Coordinate both onward and return transportation with customised Turbhe round-trip taxi packages. Suitable rental arrangements support corporate meetings, industrial visits, family vacations, religious tours, overnight accommodation stops, sightseeing excursions, and scheduled return journeys to Navi Mumbai."
    },
    {
      name: "Turbhe Corporate Cab Service",
      description:
        "Support business transportation requirements with Turbhe corporate cab service from DK Tours & Travels. Customised rental enquiries accommodate companies around Turbhe MIDC, TTC Industrial Area, and nearby commercial establishments for employee transportation, executive transfers, and business meetings."
    },
    {
      name: "Turbhe Industrial Area Pickup Cab",
      description:
        "Arrange dedicated industrial area pickup cab transportation for employees, visiting clients, technical professionals, and management executives working around Turbhe MIDC. Flexible booking enquiries support factory visits, shift schedules, industrial inspections, office connections, and coordinated business travel."
    },
    {
      name: "Turbhe Innova Cab Service",
      description:
        "Experience spacious passenger seating with Toyota Innova and Innova Crysta cab rental options in Turbhe. These versatile MPVs suit management executives, business delegates, family groups, senior citizens, airport passengers, and travellers planning comfortable long-distance road journeys."
    },
    {
      name: "Turbhe Ertiga Rental",
      description:
        "Balance practical passenger capacity and economical transportation with Maruti Suzuki Ertiga rental arrangements in Turbhe. This versatile MPV suits small families, employee groups, corporate visitors, airport transfers, and comfortable outstation journeys according to passenger and luggage requirements."
    },
    {
      name: "Turbhe Swift Dzire Taxi",
      description:
        "Select Swift Dzire taxi transportation for economical local journeys and comfortable intercity transfers from Turbhe. This practical sedan suits individual passengers, working professionals, couples, and small families requiring business transportation, airport drops, or private outstation travel."
    },
    {
      name: "Turbhe Cab Fare",
      description:
        "Understand your transportation expenses by requesting detailed Turbhe cab fare quotations before booking. Rental estimates depend on vehicle selection, pickup address, destination distance, booking duration, highway tolls, parking expenses, driver allowances, and applicable additional charges."
    },
    {
      name: "Turbhe Taxi Service Near Me",
      description:
        "Looking for convenient taxi service near Turbhe? DK Tours & Travels assists passengers with transportation enquiries around Turbhe Railway Station, APMC Market, industrial establishments, residential neighbourhoods, and surrounding Navi Mumbai locations for local and outstation journeys."
    }
  ],

  tableData: [
    ["Cab Service in Turbhe"],
    ["Turbhe Cab Booking"],
    ["Taxi Service in Turbhe"],
    ["Best Cab Service Turbhe"],
    ["Turbhe Taxi Booking Online"],
    ["Affordable Taxi Service Turbhe"],
    ["24x7 Cab Service Turbhe"],
    ["Turbhe Outstation Cab Service"],
    ["Turbhe Airport Taxi Booking"],
    ["Turbhe to Mumbai Airport Cab"],
    ["Turbhe Car Rental with Driver"],
    ["Turbhe One Way Cab"],
    ["Turbhe Round Trip Taxi"],
    ["Turbhe Corporate Cab Service"],
    ["Turbhe Industrial Area Pickup Cab"],
    ["Turbhe Innova Cab Service"],
    ["Turbhe Ertiga Rental"],
    ["Turbhe Swift Dzire Taxi"],
    ["Turbhe Cab Fare"],
    ["Turbhe Taxi Service Near Me"]
  ],

  whychoose: [
    {
      WhyChooseheading: "Comfortable And Affordable Cab Service In Turbhe",
      WhyChoosedescription:
        "DK Tours & Travels helps passengers organise transportation for industrial appointments, personal journeys, airport connections, and extended holidays. Flexible cab rental packages accommodate corporate employees, business executives, individual travellers, family groups, and personalised outstation transportation requirements."
    },
    {
      WhyChooseheading: "Convenient Doorstep Cab Pickup Across Turbhe And Navi Mumbai",
      WhyChoosedescription:
        "Begin your journey from Turbhe MIDC, Turbhe Railway Station, APMC Market, Sanpada, Juinagar, or surrounding neighbourhoods. Advance reservations help coordinate residential pickups, industrial office connections, preferred departure schedules, passenger requirements, and convenient direct destination transfers."
    },
    {
      WhyChooseheading: "Dedicated Corporate And Industrial Area Cab Service In Turbhe",
      WhyChoosedescription:
        "Efficient transportation planning supports smooth business operations across manufacturing industries and commercial establishments. Customised corporate cab enquiries around Turbhe MIDC and TTC Industrial Area accommodate employee transfers, executive journeys, client pickups, factory inspections, and scheduled business meetings."
    },
    {
      WhyChooseheading: "Multiple AC Sedan SUV Swift Dzire Ertiga Kia Carens And Innova Crysta Options",
      WhyChoosedescription:
        "Select transportation that matches your passenger requirements, luggage capacity, and journey duration. Explore economical Swift Dzire and Hyundai Aura sedans, versatile Ertiga and Kia Carens MPVs, premium Innova Crysta, and suitable group transportation options according to availability."
    },
    {
      WhyChooseheading: "Transparent Turbhe Cab Fare And Budget Friendly Taxi Rental Charges",
      WhyChoosedescription:
        "Clear transportation quotations help customers plan personal and corporate travel expenses effectively. Review vehicle charges, journey distances, rental durations, highway tolls, parking expenses, applicable driver allowances, and package inclusions before confirming your preferred cab reservation."
    },
    {
      WhyChooseheading: "Convenient Mumbai Airport And Navi Mumbai Airport Taxi Transfers From Turbhe",
      WhyChoosedescription:
        "Simplify important flight connections with dedicated airport transportation arrangements from Turbhe's industrial establishments and residential locations. Advance booking helps coordinate flight schedules, passenger seating, luggage requirements, corporate pickups, suitable departure timings, and designated airport terminal transfers."
    },
    {
      WhyChooseheading: "Flexible Turbhe One Way Round Trip And Outstation Cab Packages",
      WhyChoosedescription:
        "Enjoy greater flexibility when planning professional journeys, family vacations, and religious pilgrimages. Explore direct one-way transfers, round-trip reservations, extended sightseeing packages, and customised outstation transportation to Pune, Goa, Nashik, Shirdi, Mahabaleshwar, and other popular destinations."
    },
    {
      WhyChooseheading: "Easy Online Turbhe Taxi Booking And Advance Cab Reservations",
      WhyChoosedescription:
        "Arrange your preferred transportation through convenient online reservation assistance with DK Tours & Travels. Provide your industrial or residential pickup address, travel dates, passenger count, vehicle preferences, destination details, and return requirements to receive customised rental quotations."
    }
  ]
};


const faqData = [
  {
    question: "Where can residents book Cabs Service Turbhe for everyday transportation?",
    answer: "Pune Taxi Service offers taxi rental options for personal appointments, industrial visits, airport transfers, and outstation journeys.",
  },
  {
    question: "Visiting wholesale markets near Turbhe and APMC Market?",
    answer: "Local cab rentals can accommodate market visits, commercial appointments, shopping trips, and multiple destination stops.",
  },
  {
    question: "Does Turbhe taxi service cover nearby industrial establishments?",
    answer: "Business transportation enquiries include Turbhe MIDC, Pawane MIDC, TTC Industrial Area, and surrounding manufacturing facilities.",
  },
  {
    question: "Which destinations are popular for outstation trips from Turbhe?",
    answer: "Travellers can explore Pune, Dapoli, Shirdi, Nashik, Goa, Ganpatipule, Satara, and Mahabaleshwar through private cab rentals.",
  },
  {
    question: "Reaching Turbhe railway station with family and luggage?",
    answer: "Scheduled station transfers can be requested for nearby residential societies, hotels, offices, and commercial addresses.",
  },
  {
    question: "Can factory employees reserve regular transportation from Turbhe?",
    answer: "Recurring employee cab arrangements may accommodate shift timings, designated pickup locations, working days, and passenger requirements.",
  },
  {
    question: "Which vehicles suit group journeys starting from Turbhe?",
    answer: "Ertiga, Kia Carens, Innova Crysta, and Tempo Traveller accommodate different group sizes and long-distance travel requirements.",
  },
  {
    question: "Is a direct cab from Turbhe to Navi Mumbai Airport possible?",
    answer: "Passengers can request dedicated airport transfers according to flight schedules, boarding addresses, and luggage capacity requirements.",
  },
  {
    question: "Will customers receive a separate quotation for one-way journeys?",
    answer: "One-way taxi quotations depend on destination distance, selected vehicle, applicable tolls, and agreed rental conditions.",
  },
  {
    question: "How early can passengers schedule their Turbhe taxi reservation?",
    answer: "Reserve your preferred vehicle with Pune Taxi Service in advance to coordinate departure timings and transportation requirements.",
  },
];

const testimonials = [
  {
    id: 1,
    name: "Mr. Akash Gawali",
    feedback: "Several supplier meetings around Turbhe MIDC required flexible transportation. The full-day cab rental option matched my business schedule.",
    rating: 5,
  },
  {
    id: 2,
    name: "Mrs. Sonali Kharat",
    feedback: "Spending a peaceful weekend in Ganpatipule was our family plan. Pune Taxi Service explained suitable vehicles and convenient outstation packages.",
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
  "name": "Cabs Service Turbhe",
  "image": "https://www.dktourstravels.com/assets/images/cabs-service-turbhe.webp",
  "description": "Looking for convenient Cabs Service Turbhe for business or personal travel? DK Tours & Travels offers flexible chauffeur-driven car hire packages for commercial market visits and outstation journeys. Choose from Swift Dzire, Ertiga, Toyota Rumion, Kia Carens and Innova Crysta. Arrange doorstep pickups from Turbhe MIDC, APMC Market, Turbhe Railway Station and nearby areas. Enjoy comfortable airport transfers, corporate travel and flexible cab bookings to Pune, Shirdi, Nashik, Goa and Mahabaleshwar.",
  "brand": {
    "@type": "Brand",
    "name": "DK Tours & Travels"
  },
  "aggregateRating": {
    "@type": "AggregateRating",
    "ratingValue": "4.8",
    "ratingCount": "18357"
  },
  "offers": {
    "@type": "Offer",
    "priceCurrency": "INR",
    "availability": "https://schema.org/InStock",
    "url": "https://www.dktourstravels.com/cabs-service-turbhe"
  }
};




  return (
    <div>


<Helmet>
  <title>Cabs Service Turbhe | Flexible Chauffeur-Driven Car Hire Packages for Commercial Market Visits and Outstation Journeys | +91 7498222026</title>

  <meta
    name="description"
    content="Book Cabs Service Turbhe with DK Tours & Travels for chauffeur-driven car hire, commercial market visits, airport transfers and outstation journeys. Call +91 7498222026."
  />

  <meta
    name="keywords"
    content="Cabs Service Turbhe, Cab Service in Turbhe, Turbhe Cab Booking, Taxi Service in Turbhe, Best Cab Service Turbhe, Turbhe Taxi Booking Online, Affordable Taxi Service Turbhe, 24x7 Cab Service Turbhe, Turbhe Outstation Cab"
  />

  <link
    rel="canonical"
    href="https://www.dktourstravels.com/cabs-service-turbhe"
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
              <img src='/images/keyword/125.jpg' alt='img' className='img-fluid' />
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

export default Cabservicturbbhe;