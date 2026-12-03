import BusRatesTable from './BusRatesTable';
import './smallkey.css';
import { Helmet } from 'react-helmet';
import FaqSection from './FAQKeyword';
import FleetHighway from './FleetHighway';
import ContactShowcase from './phoneToWhatsApp';
import TestimonialSectionKeyword from './TestimonialSectionKeyword';

function Cabservceinghansoli() {

const cardData = {
  keyword: "Cab Service in Ghansoli",

  headingDescription:
    "DK Tours & Travels offers comfortable Cab Service in Ghansoli for corporate employees, residential communities, business travellers, and families seeking convenient transportation. From daily office journeys around Reliance Corporate Park and Mahape MIDC to airport transfers and extended outstation holidays, explore flexible chauffeur-driven cab packages. Select Swift Dzire, Hyundai Aura, Ertiga, Kia Carens, or Innova Crysta according to your passenger count and travel preferences. Plan convenient journeys to Pune, Goa, Nashik, Shirdi, and other popular destinations with doorstep pickups, transparent taxi fare quotations, customised round-trip packages, and easy online cab booking assistance.",

  topPlaces: [
    {
      title: "Mahabaleshwar",
      description:
        "Spend a refreshing holiday exploring Mahabaleshwar's green valleys, strawberry plantations, scenic viewpoints, and peaceful mountain surroundings. Private cab packages allow families and couples to visit Venna Lake, Wilson Point, Mapro Garden, and nearby Panchgani attractions."
    },
    {
      title: "Alibaug",
      description:
        "Take a relaxing coastal break at Alibaug, known for its sandy beaches, historic forts, and charming seaside resorts. Dedicated transportation suits family picnics, destination weddings, corporate retreats, romantic holidays, and sightseeing excursions to surrounding coastal villages."
    },
    {
      title: "Shirdi",
      description:
        "Seek spiritual blessings at Shri Sai Baba Samadhi Mandir through a comfortable pilgrimage journey from Ghansoli. Flexible cab arrangements allow devotees to coordinate temple visits, accommodation transfers, family religious tours, and additional excursions to Shani Shingnapur."
    },
    {
      title: "Ganpatipule",
      description:
        "Combine a sacred temple visit with a peaceful beach vacation at Ganpatipule. Customised outstation transportation helps families explore the famous Ganpati Temple, picturesque Konkan coastline, nearby villages, traditional attractions, and scenic coastal routes."
    },
    {
      title: "Goa",
      description:
        "Enjoy a memorable coastal holiday filled with beautiful beaches, heritage churches, colourful markets, and tropical landscapes. Flexible cab packages from Ghansoli accommodate resort transfers, honeymoon journeys, family vacations, and personalised North and South Goa sightseeing."
    },
    {
      title: "Trimbakeshwar",
      description:
        "Visit the revered Trimbakeshwar Jyotirlinga Temple near Nashik for a meaningful religious journey. Dedicated pilgrimage transportation suits senior citizens, family devotees, and spiritual groups planning temple rituals, accommodation transfers, and additional sightseeing around Panchavati."
    },
    {
      title: "Chhatrapati Sambhajinagar",
      description:
        "Explore Maharashtra's architectural and cultural heritage through attractions such as Bibi Ka Maqbara, Daulatabad Fort, and Ellora Caves. Multi-day cab arrangements suit history enthusiasts, educational groups, family travellers, and devotees visiting Grishneshwar Jyotirlinga Temple."
    },
    {
      title: "Malshej Ghat",
      description:
        "Admire the spectacular mountain passes, seasonal waterfalls, misty valleys, and natural beauty of Malshej Ghat. Comfortable private transportation suits photography enthusiasts, nature lovers, family groups, and travellers seeking a refreshing escape from Navi Mumbai."
    },
    {
      title: "Pandharpur",
      description:
        "Experience Maharashtra's devotional traditions at the sacred Shri Vitthal Rukmini Temple in Pandharpur. Personalised pilgrimage cab packages allow families, senior citizens, and religious groups to organise temple visits and optional journeys to Akkalkot and Tuljapur."
    },
    {
      title: "Surat",
      description:
        "Connect Ghansoli with Surat's textile markets, diamond trading establishments, commercial districts, and cultural attractions through private intercity transportation. Flexible cab arrangements suit business professionals, family visitors, shopping enthusiasts, and passengers planning extended journeys across Gujarat."
    }
  ],

  services: [
    {
      name: "Cab Service in Ghansoli",
      description:
        "DK Tours & Travels provides cab service in Ghansoli for office commutes, residential pickups, airport connections, and outstation journeys. Choose suitable chauffeur-driven transportation based on your destination, passenger requirements, luggage capacity, departure schedule, and travel budget."
    },
    {
      name: "Ghansoli Cab Booking",
      description:
        "Secure suitable transportation for your upcoming journey through Ghansoli cab booking assistance. Submit your pickup address, preferred departure time, passenger count, vehicle requirements, and destination details to receive a customised quotation for your travel plans."
    },
    {
      name: "Taxi Service in Ghansoli",
      description:
        "From railway station connections to important business appointments, taxi service in Ghansoli simplifies everyday transportation. Private rental options suit shopping trips, family visits, hospital appointments, corporate meetings, and comfortable journeys throughout Navi Mumbai."
    },
    {
      name: "Best Cab Service Ghansoli",
      description:
        "Passenger comfort, transparent pricing, convenient reservations, and suitable vehicle selection are important when choosing the best cab service in Ghansoli. DK Tours & Travels helps customers explore transportation packages that match their individual journey requirements."
    },
    {
      name: "Ghansoli Taxi Booking Online",
      description:
        "Arrange your next journey conveniently through Ghansoli taxi booking online assistance. Provide your travel information, pickup location, destination address, passenger requirements, and preferred vehicle to explore suitable local, airport, or long-distance transportation packages."
    },
    {
      name: "Affordable Cab Service Ghansoli",
      description:
        "Keep your travel budget manageable by exploring affordable cab rental options in Ghansoli. Compare economical sedan quotations, practical MPV packages, one-way transfer expenses, rental durations, and applicable additional charges before finalising your transportation reservation."
    },
    {
      name: "24 Hour Taxi Service Ghansoli",
      description:
        "Need transportation for an early morning flight or late-night journey? Enquire about Ghansoli taxi arrangements for your preferred departure time. Advance booking helps coordinate available vehicles, driver schedules, residential pickups, and convenient destination transfers."
    },
    {
      name: "Ghansoli Outstation Cab",
      description:
        "Travel beyond Navi Mumbai with customised Ghansoli outstation cab packages covering Pune, Goa, Nashik, Shirdi, Kolhapur, and other destinations. Flexible transportation arrangements suit weekend getaways, religious pilgrimages, corporate visits, family vacations, and extended sightseeing tours."
    },
    {
      name: "Ghansoli Airport Transfer Taxi",
      description:
        "Coordinate your flight connections with dedicated airport transfer taxi arrangements from Ghansoli. Transportation enquiries cover Mumbai International Airport and Navi Mumbai International Airport, with advance planning for passenger luggage, flight schedules, pickup addresses, and terminal drops."
    },
    {
      name: "Ghansoli to Mumbai Airport Cab",
      description:
        "Reach Chhatrapati Shivaji Maharaj International Airport directly from Ghansoli with private chauffeur-driven transportation. Suitable cab arrangements accommodate corporate executives, international travellers, domestic passengers, and families requiring convenient airport drops according to their flight departure schedules."
    },
    {
      name: "Ghansoli Car Rental with Driver",
      description:
        "Leave the driving responsibilities behind while attending business meetings, exploring tourist attractions, or enjoying family holidays. Ghansoli car rental with driver packages provide flexible transportation options for local journeys, intercity transfers, and customised multi-day travel."
    },
    {
      name: "Ghansoli One Way Taxi",
      description:
        "Pay for transportation according to your onward journey requirements with Ghansoli one-way taxi booking options. Direct transfer arrangements suit airport drops, business appointments, residential relocations, extended vacations, and passengers who do not require immediate return travel."
    },
    {
      name: "Ghansoli Round Trip Cab",
      description:
        "Plan your complete travel itinerary with Ghansoli round-trip cab packages covering onward and return transportation. Customised rental arrangements accommodate temple visits, family holidays, corporate meetings, overnight stays, sightseeing excursions, and scheduled return journeys."
    },
    {
      name: "Ghansoli Innova Crysta Rental",
      description:
        "Experience spacious interiors and enhanced passenger comfort with Toyota Innova Crysta rental arrangements in Ghansoli. This premium MPV suits executive transportation, family vacations, airport transfers, senior citizen journeys, and comfortable long-distance road trips."
    },
    {
      name: "Ghansoli Ertiga Cab Service",
      description:
        "Choose Maruti Suzuki Ertiga for practical and economical group transportation from Ghansoli. Its versatile seating configuration suits small families, corporate employees, groups of friends, airport passengers, and travellers planning comfortable outstation journeys with suitable luggage capacity."
    },
    {
      name: "Ghansoli Swift Dzire Taxi",
      description:
        "Travel economically with Swift Dzire taxi rental options for Ghansoli pickups and intercity transfers. This practical sedan suits individual passengers, couples, business professionals, and small families requiring comfortable transportation for airport drops or personal journeys."
    },
    {
      name: "Ghansoli Corporate Cab Booking",
      description:
        "Streamline professional transportation requirements through Ghansoli corporate cab booking assistance from DK Tours & Travels. Customised enquiries support businesses around Reliance Corporate Park, Mahape MIDC, and nearby commercial districts for employee transfers and executive journeys."
    },
    {
      name: "Ghansoli Family Trip Cab",
      description:
        "Make family outings more enjoyable with dedicated Ghansoli family trip cab transportation. Plan comfortable journeys with children and senior citizens, allowing for holiday luggage, scheduled meal breaks, temple visits, beach vacations, and personalised sightseeing excursions."
    },
    {
      name: "Ghansoli Taxi Fare",
      description:
        "Get a clearer understanding of transportation expenses by requesting Ghansoli taxi fare quotations. Rental estimates depend on vehicle selection, pickup location, destination distance, journey duration, highway tolls, parking expenses, and applicable driver allowances."
    },
    {
      name: "Ghansoli Cab Service Near Me",
      description:
        "Searching for a convenient cab service near Ghansoli? DK Tours & Travels assists passengers with transportation enquiries around Ghansoli Railway Station, residential sectors, corporate offices, and neighbouring Navi Mumbai locations for local and outstation journeys."
    }
  ],

  tableData: [
    ["Cab Service in Ghansoli"],
    ["Ghansoli Cab Booking"],
    ["Taxi Service in Ghansoli"],
    ["Best Cab Service Ghansoli"],
    ["Ghansoli Taxi Booking Online"],
    ["Affordable Cab Service Ghansoli"],
    ["24 Hour Taxi Service Ghansoli"],
    ["Ghansoli Outstation Cab"],
    ["Ghansoli Airport Transfer Taxi"],
    ["Ghansoli to Mumbai Airport Cab"],
    ["Ghansoli Car Rental with Driver"],
    ["Ghansoli One Way Taxi"],
    ["Ghansoli Round Trip Cab"],
    ["Ghansoli Innova Crysta Rental"],
    ["Ghansoli Ertiga Cab Service"],
    ["Ghansoli Swift Dzire Taxi"],
    ["Ghansoli Corporate Cab Booking"],
    ["Ghansoli Family Trip Cab"],
    ["Ghansoli Taxi Fare"],
    ["Ghansoli Cab Service Near Me"]
  ],

  whychoose: [
    {
      WhyChooseheading: "Comfortable And Affordable Cab Service In Ghansoli",
      WhyChoosedescription:
        "DK Tours & Travels helps customers organise transportation according to their personal and professional requirements. Explore flexible cab packages for office commutes, family outings, airport connections, business appointments, religious pilgrimages, weekend holidays, and extended outstation journeys."
    },
    {
      WhyChooseheading: "Convenient Doorstep Cab Pickup Across Ghansoli And Navi Mumbai",
      WhyChoosedescription:
        "Start your journey from Ghansoli Sector 4, Sector 7, Sector 15, Ghansoli Railway Station, or nearby residential neighbourhoods. Advance reservations help coordinate convenient pickup addresses, preferred departure schedules, corporate office connections, and direct destination transfers."
    },
    {
      WhyChooseheading: "Multiple AC Sedan SUV Ertiga Kia Carens And Innova Crysta Rental Options",
      WhyChoosedescription:
        "Different journeys require different vehicle configurations and passenger capacities. Choose economical Swift Dzire and Hyundai Aura sedans, practical Ertiga and Kia Carens vehicles, or premium Innova Crysta rentals according to luggage requirements, passenger count, and journey duration."
    },
    {
      WhyChooseheading: "Transparent Ghansoli Taxi Fare And Budget Friendly Cab Rental Charges",
      WhyChoosedescription:
        "Avoid uncertainty about transportation expenses by reviewing detailed rental quotations before booking. Understand vehicle charges, journey distances, rental duration, highway tolls, parking expenses, applicable driver allowances, and package inclusions according to your selected travel itinerary."
    },
    {
      WhyChooseheading: "Dedicated Ghansoli Corporate Cab Booking For IT Parks And Business Companies",
      WhyChoosedescription:
        "Efficient transportation planning helps businesses coordinate employee journeys and professional appointments. Customised corporate cab enquiries cover Reliance Corporate Park, Millennium Business Park, Mahape MIDC, and surrounding commercial establishments for executive transfers, employee transportation, and business meetings."
    },
    {
      WhyChooseheading: "Flexible Ghansoli One Way Round Trip And Outstation Cab Packages",
      WhyChoosedescription:
        "Travel according to your preferred schedule with direct one-way transfers, round-trip reservations, and extended holiday packages. Personalised transportation arrangements accommodate Pune, Goa, Nashik, Shirdi, Mahabaleshwar, and other destinations for family vacations, business journeys, and sightseeing tours."
    },
    {
      WhyChooseheading: "Convenient Mumbai Airport And Navi Mumbai Airport Transfers From Ghansoli",
      WhyChoosedescription:
        "Organise your airport journey with dedicated private cab arrangements from Ghansoli to either Mumbai International Airport or Navi Mumbai International Airport. Advance planning helps coordinate flight schedules, passenger luggage, pickup timings, vehicle selection, and designated terminal transfers."
    },
    {
      WhyChooseheading: "Easy Online Ghansoli Taxi Booking And Personalised Travel Assistance",
      WhyChoosedescription:
        "Booking your next journey becomes convenient with online reservation assistance from DK Tours & Travels. Provide your travel dates, pickup address, passenger count, preferred vehicle, destination details, and return requirements to receive a customised transportation quotation."
    }
  ]
};


const faqData = [
  {
    question: "What transportation options are available through Cab Service in Ghansoli?",
    answer: "Pune Taxi Service offers cab rental options for airport transfers, corporate commuting, residential travel, weekend holidays, and outstation journeys.",
  },
  {
    question: "Need regular transportation to Reliance Corporate Park?",
    answer: "Customised corporate cab packages can accommodate employee transportation, executive visits, office meetings, and scheduled transfers around Ghansoli.",
  },
  {
    question: "Which residential locations in Ghansoli are covered for taxi pickups?",
    answer: "Pickup enquiries include Ghansoli Gaon, Sector 4, Sector 8, Sector 11, Sector 21, and nearby residential complexes.",
  },
  {
    question: "Can Ghansoli residents hire a cab for religious tours?",
    answer: "Personalised pilgrimage packages may cover Shirdi, Trimbakeshwar, Bhimashankar, Ashtavinayak temples, and Kolhapur Mahalaxmi Temple.",
  },
  {
    question: "Is intercity transportation available from Ghansoli to Pune?",
    answer: "One-way and round-trip cab enquiries accommodate journeys to Pimpri Chinchwad, Hinjewadi, Baner, Kharadi, and central Pune.",
  },
  {
    question: "Organising a family vacation outside Navi Mumbai?",
    answer: "Ertiga, Kia Carens, and Innova Crysta are suitable vehicle options for family holidays and extended sightseeing journeys.",
  },
  {
    question: "Does Ghansoli cab booking include railway station transfers?",
    answer: "Passengers can request scheduled pickups and drops at Ghansoli railway station, nearby hotels, and residential addresses.",
  },
  {
    question: "Can business travellers reserve taxis for multiple industrial appointments?",
    answer: "Dedicated rental arrangements may accommodate visits to Rabale MIDC, Mahape MIDC, TTC Industrial Area, and nearby commercial locations.",
  },
  {
    question: "Are early morning airport transfers possible from Ghansoli?",
    answer: "Pre-booked airport taxis can accommodate early departures, subject to vehicle availability, driver schedules, and confirmed pickup timings.",
  },
  {
    question: "How can passengers check Ghansoli taxi rental prices?",
    answer: "Share your destination, journey duration, pickup address, and preferred car with Pune Taxi Service to receive a customised quotation.",
  },
];

const testimonials = [
  {
    id: 1,
    name: "Mr. Mandar Gharat",
    feedback: "Frequent appointments across TTC Industrial Area required flexible transportation. The dedicated cab rental option matched my business travel needs.",
    rating: 5,
  },
  {
    id: 2,
    name: "Mrs. Madhura Tandel",
    feedback: "Taking our parents to Trimbakeshwar was a special family occasion. Pune Taxi Service explained comfortable vehicles and convenient pilgrimage packages.",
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
  "name": "Cab Service in Airoli",
  "image": "https://www.dktourstravels.com/assets/images/cab-service-in-airoli.webp",
  "description": "Make business and personal journeys more convenient with Cab Service in Airoli from DK Tours & Travels. Our customized employee transportation and executive car hire packages for IT professionals include Swift Dzire, Ertiga, Toyota Rumion, Kia Carens and Innova Crysta. Arrange doorstep pickups from Mindspace Airoli, Reliable Tech Park and residential areas. Enjoy professional drivers, airport transfers and flexible outstation journeys to Pune, Nashik, Shirdi and Goa.",
  "brand": {
    "@type": "Brand",
    "name": "DK Tours & Travels"
  },
  "aggregateRating": {
    "@type": "AggregateRating",
    "ratingValue": "4.8",
    "ratingCount": "19648"
  },
  "offers": {
    "@type": "Offer",
    "priceCurrency": "INR",
    "availability": "https://schema.org/InStock",
    "url": "https://www.dktourstravels.com/cab-service-in-airoli"
  }
};






  return (
    <div>

<Helmet>
  <title>Cab Service in Airoli | Customized Employee Transportation and Executive Car Hire Packages for IT Professionals | +91 7498222026</title>

  <meta
    name="description"
    content="Book Cab Service in Airoli with DK Tours & Travels for employee transportation, executive car hire, airport transfers and outstation travel. Call +91 7498222026."
  />

  <meta
    name="keywords"
    content="Cab Service in Airoli, Airoli Cab Booking, Taxi Service in Airoli, Best Cab Service in Airoli, Airoli Airport Cab, Airoli Outstation Taxi, Executive Car Hire Airoli"
  />

  <link
    rel="canonical"
    href="https://www.dktourstravels.com/cab-service-in-airoli"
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
              <img src='/images/keyword/123.jpg' alt='img' className='img-fluid' />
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

export default Cabservceinghansoli;