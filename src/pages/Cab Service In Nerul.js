import BusRatesTable from './BusRatesTable';
import './smallkey.css';
import { Helmet } from 'react-helmet';
import FaqSection from './FAQKeyword';
import FleetHighway from './FleetHighway';
import ContactShowcase from './phoneToWhatsApp';
import TestimonialSectionKeyword from './TestimonialSectionKeyword';

function Cabserviceinnerul() {

const cardData = {
  keyword: "Cab Service In Nerul",

  headingDescription:
    "Looking for comfortable transportation from Nerul for your next business meeting, airport journey, or family holiday? DK Tours & Travels offers flexible Cab Service in Nerul with chauffeur-driven vehicles suitable for local and long-distance travel. Choose Swift Dzire, Hyundai Aura, Ertiga, Kia Carens, or Innova Crysta according to your passenger and luggage requirements. Arrange convenient pickups from Nerul Railway Station, Seawoods, Palm Beach Road, and surrounding residential sectors. Explore customised outstation packages, corporate transportation, airport transfers, one-way taxis, and round-trip cab rentals with transparent fare quotations and convenient online booking assistance.",

  topPlaces: [
    {
      title: "Panchgani",
      description:
        "Enjoy a refreshing mountain holiday in Panchgani, featuring scenic valleys, strawberry plantations, and picturesque viewpoints. Personalised cab packages allow families and couples to explore Table Land, Sydney Point, Parsi Point, and nearby Mahabaleshwar attractions."
    },
    {
      title: "Bhimashankar",
      description:
        "Experience a peaceful spiritual journey to Bhimashankar Jyotirlinga Temple surrounded by the forested landscapes of the Western Ghats. Private pilgrimage transportation suits family devotees, senior citizens, religious groups, and travellers seeking meaningful devotional experiences."
    },
    {
      title: "Alibaug",
      description:
        "Spend quality time along Alibaug's beautiful coastline, featuring sandy beaches, historic forts, and relaxing seaside resorts. Flexible outstation cab packages support family picnics, destination weddings, romantic holidays, corporate outings, and customised coastal sightseeing journeys."
    },
    {
      title: "Pune",
      description:
        "Connect Nerul with Pune's prominent technology parks, industrial establishments, educational institutions, and cultural attractions. Dedicated intercity transportation supports business meetings, corporate appointments, student journeys, residential transfers, and convenient visits to Hinjewadi and Pimpri Chinchwad."
    },
    {
      title: "Shirdi",
      description:
        "Seek blessings at Shri Sai Baba Samadhi Mandir through a comfortable pilgrimage journey from Nerul. Customised transportation arrangements allow devotees to plan temple visits, accommodation transfers, family religious tours, and additional excursions to Shani Shingnapur."
    },
    {
      title: "Guhagar",
      description:
        "Discover the natural beauty of Guhagar, known for its peaceful beaches, traditional temples, coconut plantations, and scenic Konkan surroundings. Private cab transportation suits family vacations, spiritual visits, honeymoon journeys, and extended coastal sightseeing experiences."
    },
    {
      title: "Igatpuri",
      description:
        "Reconnect with nature amidst Igatpuri's mist-covered mountains, scenic valleys, waterfalls, and peaceful meditation retreats. Flexible cab packages suit photography enthusiasts, wellness retreat visitors, family travellers, and corporate groups planning refreshing weekend escapes from Navi Mumbai."
    },
    {
      title: "Goa",
      description:
        "Explore Goa's vibrant coastal culture, beautiful beaches, heritage churches, historic forts, and tropical resorts. Customised outstation transportation allows families, honeymoon couples, and groups of friends to plan memorable holidays across North and South Goa."
    },
    {
      title: "Shegaon",
      description:
        "Visit the revered Shri Gajanan Maharaj Temple in Shegaon for a spiritually enriching pilgrimage. Dedicated long-distance cab arrangements suit family devotees, senior citizens, religious groups, and passengers planning extended devotional journeys across Maharashtra."
    },
    {
      title: "Statue of Unity",
      description:
        "Discover Gujarat's impressive Statue of Unity alongside picturesque Narmada River landscapes, landscaped gardens, and surrounding tourist attractions. Multi-day cab packages support educational excursions, family holidays, group sightseeing, and personalised journeys exploring Gujarat's cultural heritage."
    }
  ],

  services: [
    {
      name: "Cab Service in Nerul",
      description:
        "DK Tours & Travels offers cab service in Nerul for residential pickups, corporate journeys, airport transfers, and outstation vacations. Choose suitable chauffeur-driven transportation according to your destination, passenger count, luggage capacity, preferred departure schedule, and travel budget."
    },
    {
      name: "Nerul Cab Booking",
      description:
        "Reserve transportation for your upcoming journey through convenient Nerul cab booking assistance. Provide your residential or office pickup address, travel date, passenger requirements, preferred vehicle category, and destination information to receive a customised rental quotation."
    },
    {
      name: "Taxi Service in Nerul",
      description:
        "Travel conveniently between Nerul's residential neighbourhoods, commercial establishments, educational institutions, and railway stations with private taxi transportation. Flexible rental options suit shopping excursions, medical appointments, family visits, business meetings, and comfortable journeys across Navi Mumbai."
    },
    {
      name: "Best Cab Service Nerul",
      description:
        "A comfortable journey begins with selecting suitable vehicles, clear fare quotations, and well-coordinated pickup arrangements. When comparing the best cab service in Nerul, explore transportation packages from DK Tours & Travels according to your individual travel requirements."
    },
    {
      name: "Nerul Taxi Booking Online",
      description:
        "Plan transportation from the convenience of your home or workplace through Nerul taxi booking online assistance. Share your pickup location, destination address, travel schedule, passenger count, and vehicle preferences for suitable local or outstation rental quotations."
    },
    {
      name: "Affordable Taxi Service Nerul",
      description:
        "Make your travel budget go further by exploring affordable taxi rental options in Nerul. Compare economical sedan packages, practical MPV rentals, journey distances, booking durations, one-way transfer quotations, and applicable additional expenses before confirming your reservation."
    },
    {
      name: "24 Hour Cab Service Nerul",
      description:
        "Unexpected travel requirements, early morning flights, and late-night departures require careful transportation planning. Enquire about Nerul cab availability for your preferred timings, with advance reservations helping coordinate suitable vehicles, driver schedules, and convenient pickup arrangements."
    },
    {
      name: "Nerul Outstation Cab",
      description:
        "Explore exciting destinations beyond Navi Mumbai with Nerul outstation cab packages from DK Tours & Travels. Flexible rental arrangements support journeys to Pune, Goa, Nashik, Shirdi, Mahabaleshwar, and other destinations for family holidays, business visits, and pilgrimages."
    },
    {
      name: "Nerul Airport Transfer Taxi",
      description:
        "Simplify your flight connections with dedicated Nerul airport transfer taxi arrangements for Mumbai International Airport and Navi Mumbai International Airport. Advance planning helps coordinate passenger luggage, flight schedules, suitable departure timings, vehicle selection, and terminal transfers."
    },
    {
      name: "Nerul to Mumbai Airport Cab",
      description:
        "Reach Chhatrapati Shivaji Maharaj International Airport directly from Nerul with private chauffeur-driven cab transportation. Suitable rental arrangements support international visitors, domestic passengers, corporate executives, and families requiring comfortable airport drops according to their scheduled flight departures."
    },
    {
      name: "Nerul Car Rental with Driver",
      description:
        "Enjoy the convenience of travelling without handling traffic, navigation, or driving responsibilities through Nerul car rental with driver arrangements. Flexible transportation packages suit corporate appointments, family outings, local sightseeing, shopping excursions, and extended outstation holidays."
    },
    {
      name: "Nerul One Way Taxi Service",
      description:
        "Book direct destination transfers without arranging an immediate return journey through Nerul one-way taxi service. Suitable rental packages support airport drops, residential relocations, business appointments, educational journeys, extended vacations, and convenient intercity transportation across Maharashtra."
    },
    {
      name: "Nerul Round Trip Cab",
      description:
        "Keep your complete travel itinerary organised with Nerul round-trip cab packages covering onward and return transportation. Customised rental arrangements support religious pilgrimages, corporate meetings, family vacations, overnight accommodation stops, sightseeing excursions, and scheduled return journeys."
    },
    {
      name: "Nerul Innova Cab Booking",
      description:
        "Choose Toyota Innova or Innova Crysta for spacious passenger seating and comfortable long-distance journeys from Nerul. These versatile MPVs suit family groups, corporate executives, international visitors, senior citizens, and airport passengers according to luggage requirements."
    },
    {
      name: "Nerul Ertiga Taxi Service",
      description:
        "Maruti Suzuki Ertiga offers a practical combination of passenger capacity and economical transportation for journeys from Nerul. Suitable rental arrangements support small families, employee groups, friends travelling together, airport transfers, and comfortable outstation road trips."
    },
    {
      name: "Nerul Swift Dzire Cab",
      description:
        "For individual passengers, couples, and small families, Swift Dzire provides a practical sedan option for everyday transportation. Explore Nerul Swift Dzire cab rentals for business appointments, airport drops, residential transfers, and economical long-distance journeys."
    },
    {
      name: "Nerul Corporate Cab Booking",
      description:
        "Coordinate professional transportation requirements through Nerul corporate cab booking assistance from DK Tours & Travels. Customised rental enquiries support employee pickup and drop arrangements, executive transfers, client meetings, business conferences, industrial visits, and scheduled intercity journeys."
    },
    {
      name: "Nerul Family Trip Taxi",
      description:
        "Make family holidays more enjoyable with private Nerul family trip taxi transportation tailored to your itinerary. Plan journeys with children and senior citizens, allowing for holiday luggage, scheduled meal breaks, temple visits, beach vacations, and sightseeing excursions."
    },
    {
      name: "Nerul Taxi Fare and Charges",
      description:
        "Understand your expected transportation expenses through detailed Nerul taxi fare and charges quotations. Rental estimates depend on vehicle selection, destination distance, pickup requirements, journey duration, highway tolls, parking expenses, driver allowances, and applicable additional charges."
    },
    {
      name: "Nerul Cab Service Near Me",
      description:
        "Searching for convenient cab service near Nerul? DK Tours & Travels assists passengers with transportation enquiries around Nerul Railway Station, Seawoods, Palm Beach Road, residential societies, and neighbouring Navi Mumbai locations for local and outstation journeys."
    }
  ],

  tableData: [
    ["Cab Service in Nerul"],
    ["Nerul Cab Booking"],
    ["Taxi Service in Nerul"],
    ["Best Cab Service Nerul"],
    ["Nerul Taxi Booking Online"],
    ["Affordable Taxi Service Nerul"],
    ["24 Hour Cab Service Nerul"],
    ["Nerul Outstation Cab"],
    ["Nerul Airport Transfer Taxi"],
    ["Nerul to Mumbai Airport Cab"],
    ["Nerul Car Rental with Driver"],
    ["Nerul One Way Taxi Service"],
    ["Nerul Round Trip Cab"],
    ["Nerul Innova Cab Booking"],
    ["Nerul Ertiga Taxi Service"],
    ["Nerul Swift Dzire Cab"],
    ["Nerul Corporate Cab Booking"],
    ["Nerul Family Trip Taxi"],
    ["Nerul Taxi Fare and Charges"],
    ["Nerul Cab Service Near Me"]
  ],

  whychoose: [
    {
      WhyChooseheading: "Comfortable And Affordable Cab Service In Nerul",
      WhyChoosedescription:
        "DK Tours & Travels helps passengers arrange suitable transportation for everyday commutes, professional appointments, airport connections, and family holidays. Flexible rental packages accommodate individual travellers, business executives, senior citizens, family groups, and personalised long-distance travel requirements."
    },
    {
      WhyChooseheading: "Convenient Doorstep Cab Pickup Across Nerul And Seawoods",
      WhyChoosedescription:
        "Start your journey from Nerul Sector 19, Sector 21, Sector 28, Seawoods, Palm Beach Road, or nearby residential neighbourhoods. Advance reservations help coordinate preferred pickup addresses, railway station connections, office transfers, and convenient departure schedules."
    },
    {
      WhyChooseheading: "Multiple AC Sedan SUV Swift Dzire Ertiga Kia Carens And Innova Crysta Options",
      WhyChoosedescription:
        "Select the right vehicle for your journey according to passenger count, luggage capacity, travel distance, and comfort preferences. Explore economical Swift Dzire and Hyundai Aura sedans, versatile Ertiga and Kia Carens MPVs, and premium Innova Crysta rentals."
    },
    {
      WhyChooseheading: "Transparent Nerul Taxi Fare And Budget Friendly Cab Rental Charges",
      WhyChoosedescription:
        "Clear rental quotations allow passengers to plan transportation expenses before confirming reservations. Review vehicle charges, journey distances, rental durations, highway tolls, parking expenses, applicable driver allowances, and package inclusions according to your preferred travel itinerary."
    },
    {
      WhyChooseheading: "Dedicated Nerul Corporate Cab Booking And Business Transportation Service",
      WhyChoosedescription:
        "Professional journeys require transportation arrangements that complement business schedules and passenger requirements. Customised corporate cab enquiries support executive transfers, employee transportation, client meetings, business conferences, industrial visits, and intercity appointments across Navi Mumbai and surrounding destinations."
    },
    {
      WhyChooseheading: "Flexible Nerul One Way Round Trip And Outstation Cab Packages",
      WhyChoosedescription:
        "Design your travel itinerary around preferred destinations, departure schedules, and return requirements. Explore direct one-way transfers, extended round-trip holidays, spiritual pilgrimages, multi-day sightseeing packages, and comfortable outstation journeys to Pune, Goa, Nashik, Shirdi, and other destinations."
    },
    {
      WhyChooseheading: "Convenient Mumbai Airport And Navi Mumbai Airport Taxi Transfers From Nerul",
      WhyChoosedescription:
        "Prepare for your upcoming flight with dedicated private cab arrangements from Nerul to Mumbai International Airport or Navi Mumbai International Airport. Advance reservations help coordinate flight schedules, passenger seating, luggage requirements, suitable departure timings, and designated terminal transfers."
    },
    {
      WhyChooseheading: "Easy Online Nerul Cab Booking And Personalised Travel Assistance",
      WhyChoosedescription:
        "Arrange your next local, corporate, or outstation journey through convenient online booking assistance with DK Tours & Travels. Share your pickup address, travel dates, passenger count, vehicle preferences, destination details, and return requirements to receive customised transportation quotations."
    }
  ]
};


const faqData = [
  {
    question: "Make everyday travel easier with Cab Service in Nerul?",
    answer: "Pune Taxi Service offers private cab rental options for local journeys, airport transfers, corporate appointments, and outstation holidays.",
  },
  {
    question: "Which parts of Nerul are covered for doorstep taxi pickups?",
    answer: "Residential pickup enquiries include Nerul East, Nerul West, Shiravane, Juinagar, Sarsole, and surrounding residential sectors.",
  },
  {
    question: "Visiting DY Patil Stadium for a sporting event or concert?",
    answer: "Pre-booked taxi arrangements can accommodate stadium transfers, event transportation, and scheduled return journeys.",
  },
  {
    question: "Where can Nerul residents travel for a refreshing weekend break?",
    answer: "Popular outstation destinations include Matheran, Karjat, Mulshi, Lonavala, Diveagar, Kashid, and Mahabaleshwar.",
  },
  {
    question: "Can students reserve private cabs for educational visits?",
    answer: "Dedicated transportation enquiries accommodate college visits, examination centres, educational tours, and university transfers.",
  },
  {
    question: "Does Nerul taxi hire offer direct transportation to Pune?",
    answer: "Passengers can request one-way or round-trip cab packages to Pune, Pimpri Chinchwad, Hinjewadi, and nearby destinations.",
  },
  {
    question: "Choosing a spacious car for family transportation from Nerul?",
    answer: "Ertiga, Kia Carens, and Innova Crysta provide suitable seating arrangements for family outings and extended journeys.",
  },
  {
    question: "Are hospital and medical appointment transfers available in Nerul?",
    answer: "Scheduled non-emergency cab bookings can accommodate hospital visits, routine health appointments, and return transportation.",
  },
  {
    question: "How are Nerul to Mumbai Airport taxi fares calculated?",
    answer: "Airport transfer quotations consider vehicle category, travel distance, toll charges, parking expenses, and applicable waiting fees.",
  },
  {
    question: "What is required to schedule a Nerul outstation cab?",
    answer: "Send your travel dates, boarding address, destination, passenger count, and preferred vehicle to Pune Taxi Service for booking assistance.",
  },
];

const testimonials = [
  {
    id: 1,
    name: "Mr. Atharva Gharat",
    feedback: "Attending an event at DY Patil Stadium required convenient return transportation. The scheduled cab rental option suited my plans.",
    rating: 5,
  },
  {
    id: 2,
    name: "Mrs. Shalaka Pednekar",
    feedback: "A peaceful holiday in Diveagar was our family's choice. Pune Taxi Service explained comfortable vehicles and flexible outstation packages.",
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
  "name": "Cab Service In Nerul",
  "image": "https://www.dktourstravels.com/assets/images/cab-service-in-nerul.webp",
  "description": "Travel conveniently for personal and professional commitments with Cab Service In Nerul from DK Tours & Travels. Our economical door-to-door taxi rental packages for airport connectivity and weekend outstation trips feature Swift Dzire, Ertiga, Toyota Rumion, Kia Carens and Innova Crysta. Arrange pickups from Nerul Railway Station, Seawoods, Palm Beach Road and nearby residential sectors. Choose comfortable AC vehicles, professional drivers and flexible cab booking options for journeys to Pune, Lonavala, Shirdi, Goa and Mahabaleshwar.",
  "brand": {
    "@type": "Brand",
    "name": "DK Tours & Travels"
  },
  "aggregateRating": {
    "@type": "AggregateRating",
    "ratingValue": "4.8",
    "ratingCount": "18964"
  },
  "offers": {
    "@type": "Offer",
    "priceCurrency": "INR",
    "availability": "https://schema.org/InStock",
    "url": "https://www.dktourstravels.com/cab-service-in-nerul"
  }
};






  return (
    <div>


<Helmet>
  <title>Cab Service In Nerul | Economical Door-to-Door Taxi Rental Packages for Airport Connectivity and Weekend Outstation Trips | +91 7498222026</title>

  <meta
    name="description"
    content="Book Cab Service In Nerul with DK Tours & Travels for economical door-to-door taxi rentals, airport transfers and weekend outstation trips. Call +91 7498222026."
  />

  <meta
    name="keywords"
    content="Cab Service In Nerul, Nerul Cab Booking, Taxi Service in Nerul, Best Cab Service Nerul, Nerul Taxi Booking Online, Affordable Taxi Service Nerul, 24 Hour Cab Service Nerul, Nerul Outstation Cab, Nerul Airport Taxi"
  />

  <link
    rel="canonical"
    href="https://www.dktourstravels.com/cab-service-in-nerul"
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
              <img src='/images/keyword/127.jpg' alt='img' className='img-fluid' />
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

export default Cabserviceinnerul;