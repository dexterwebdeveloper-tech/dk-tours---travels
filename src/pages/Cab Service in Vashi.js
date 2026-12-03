import BusRatesTable from './BusRatesTable';
import './smallkey.css';
import { Helmet } from 'react-helmet';
import FaqSection from './FAQKeyword';
import FleetHighway from './FleetHighway';
import ContactShowcase from './phoneToWhatsApp';
import TestimonialSectionKeyword from './TestimonialSectionKeyword';

function Cabservicevashi() {

const cardData = {
  keyword: "Cab Service in Vashi",

  headingDescription:
    "DK Tours & Travels offers convenient Cab Service in Vashi for business professionals, residential passengers, tourists, and families seeking comfortable transportation across Navi Mumbai. Whether visiting commercial establishments, attending corporate meetings, catching a flight, or planning an outstation vacation, explore flexible chauffeur-driven rental packages. Choose Swift Dzire, Hyundai Aura, Ertiga, Kia Carens, or Innova Crysta according to your journey requirements. Arrange pickups from Vashi Railway Station, APMC Market, Sector 17, and nearby residential locations. Enjoy personalised one-way transfers, round-trip journeys, airport connections, corporate transportation, and outstation cab booking assistance with transparent rental quotations.",

  topPlaces: [
    {
      title: "Lonavala",
      description:
        "Leave behind the busy commercial surroundings of Vashi and explore Lonavala's scenic valleys, mountain viewpoints, waterfalls, and historical caves. Private cab packages suit weekend family outings, corporate retreats, romantic getaways, and relaxing resort holidays."
    },
    {
      title: "Nashik",
      description:
        "Experience Nashik's distinctive combination of spiritual heritage, beautiful vineyards, industrial establishments, and cultural attractions. Dedicated intercity transportation supports business appointments, family visits, temple journeys, and sightseeing excursions to Panchavati, Pandavleni Caves, and surrounding destinations."
    },
    {
      title: "Murud Janjira",
      description:
        "Explore the magnificent sea fort of Murud Janjira alongside picturesque beaches, traditional fishing villages, and beautiful coastal landscapes. Customised cab packages suit history enthusiasts, family holidaymakers, photography groups, and travellers discovering Maharashtra's Konkan coastline."
    },
    {
      title: "Shirdi",
      description:
        "Organise a devotional journey to Shri Sai Baba Samadhi Mandir with comfortable private transportation from Vashi. Flexible pilgrimage arrangements allow families and senior citizens to coordinate temple visits, accommodation transfers, and additional spiritual excursions."
    },
    {
      title: "Goa",
      description:
        "Turn your holiday plans into memorable coastal experiences with journeys to Goa's beautiful beaches, historic churches, colourful markets, and tropical resorts. Personalised cab packages support family vacations, honeymoon trips, corporate outings, and extended sightseeing itineraries."
    },
    {
      title: "Pune",
      description:
        "Reach Pune's prominent technology parks, commercial establishments, educational institutions, and residential destinations through convenient intercity cab transportation. Flexible rental arrangements suit business professionals, students, corporate executives, family visitors, and passengers requiring Pune Airport transfers."
    },
    {
      title: "Shrivardhan",
      description:
        "Enjoy peaceful seaside surroundings at Shrivardhan, known for its sandy beaches, historical significance, coconut plantations, and traditional Konkan culture. Dedicated outstation transportation suits family vacations, romantic holidays, weekend retreats, and excursions to nearby Harihareshwar."
    },
    {
      title: "Kolhapur",
      description:
        "Discover Kolhapur's fascinating cultural heritage, traditional cuisine, historic architecture, and famous Mahalaxmi Ambabai Temple. Private cab arrangements allow travellers to combine religious pilgrimages, business appointments, shopping excursions, and sightseeing visits to Panhala Fort and Jyotiba Temple."
    },
    {
      title: "Omkareshwar",
      description:
        "Visit the sacred Omkareshwar Jyotirlinga Temple situated along the Narmada River in Madhya Pradesh. Customised long-distance pilgrimage packages suit family devotees, senior citizens, spiritual groups, and travellers planning additional religious journeys to Ujjain."
    },
    {
      title: "Vapi",
      description:
        "Connect Vashi with Vapi's industrial establishments, manufacturing facilities, commercial districts, and nearby tourist attractions. Chauffeur-driven cab packages support factory visits, corporate appointments, business meetings, family journeys, and extended excursions to Daman and Silvassa."
    }
  ],

  services: [
    {
      name: "Cab Service in Vashi",
      description:
        "DK Tours & Travels provides cab service in Vashi for commercial visits, residential journeys, airport connections, and outstation travel. Select suitable chauffeur-driven vehicles according to your destination, passenger count, luggage requirements, preferred departure schedule, and transportation budget."
    },
    {
      name: "Vashi Cab Booking",
      description:
        "Prepare your transportation arrangements before leaving home or the office with convenient Vashi cab booking assistance. Share your pickup address, travel date, passenger requirements, destination details, and preferred vehicle category to receive a customised rental quotation."
    },
    {
      name: "Taxi Service in Vashi",
      description:
        "Navigate Vashi's commercial districts, shopping centres, residential neighbourhoods, and railway station connections with private taxi transportation. Flexible rental arrangements suit market visits, medical appointments, business meetings, family outings, and comfortable journeys throughout Navi Mumbai."
    },
    {
      name: "Best Cab Service in Vashi",
      description:
        "Selecting the best cab service in Vashi involves evaluating vehicle condition, passenger comfort, fare transparency, and reservation convenience. DK Tours & Travels assists customers with suitable transportation options based on their preferred destinations and individual travel requirements."
    },
    {
      name: "Vashi Taxi Booking Online",
      description:
        "Avoid unnecessary reservation complications by arranging transportation through Vashi taxi booking online assistance. Provide your travel schedule, pickup location, destination address, passenger count, and vehicle preferences to explore suitable local, airport transfer, or outstation rental packages."
    },
    {
      name: "Affordable Cab Service Vashi",
      description:
        "Find transportation options that complement your travel budget through affordable cab service enquiries in Vashi. Compare economical sedan rentals, practical MPV packages, journey distances, booking durations, one-way transfer quotations, and applicable additional expenses before confirming reservations."
    },
    {
      name: "24x7 Taxi Service Vashi",
      description:
        "Planning an early morning airport departure or late-night business journey? Enquire about Vashi taxi availability for your preferred schedule. Advance reservations help coordinate suitable vehicles, driver arrangements, residential pickups, and convenient transfers to your selected destination."
    },
    {
      name: "Vashi Outstation Cab Service",
      description:
        "Expand your travel possibilities beyond Navi Mumbai with Vashi outstation cab service from DK Tours & Travels. Customised rental packages cover Pune, Goa, Nashik, Shirdi, Mahabaleshwar, and other destinations for business journeys, family holidays, and religious pilgrimages."
    },
    {
      name: "Vashi Airport Taxi Service",
      description:
        "Organise comfortable airport connections from Vashi to Mumbai International Airport or Navi Mumbai International Airport. Advance taxi reservations help coordinate flight schedules, passenger luggage, suitable vehicle selection, preferred departure timings, and convenient designated airport terminal transfers."
    },
    {
      name: "Vashi to Mumbai Airport Cab",
      description:
        "Travel directly from Vashi to Chhatrapati Shivaji Maharaj International Airport with dedicated private cab transportation. Suitable rental arrangements support corporate executives, domestic passengers, international visitors, and family groups requiring convenient airport drops according to flight departure schedules."
    },
    {
      name: "Vashi Car Rental with Driver",
      description:
        "Enjoy greater flexibility during business appointments, shopping excursions, family outings, and extended holidays with Vashi car rental with driver arrangements. Personalised transportation packages allow passengers to focus on their itinerary while a chauffeur manages the driving."
    },
    {
      name: "Vashi One Way Cab Service",
      description:
        "Reserve direct transportation from Vashi without arranging an immediate return journey through flexible one-way cab service packages. Suitable rental options support airport drops, business appointments, residential relocations, student journeys, extended vacations, and convenient intercity destination transfers."
    },
    {
      name: "Vashi Round Trip Taxi",
      description:
        "Keep your complete journey organised with Vashi round-trip taxi packages covering onward and return transportation. Customised rental arrangements suit family vacations, corporate meetings, religious pilgrimages, overnight accommodation stops, sightseeing excursions, and scheduled return journeys."
    },
    {
      name: "Vashi Innova Crysta Cab",
      description:
        "Experience spacious cabin interiors and versatile passenger seating with Toyota Innova Crysta cab rental arrangements in Vashi. This premium MPV suits corporate executives, family groups, international visitors, airport passengers, and travellers planning comfortable long-distance road journeys."
    },
    {
      name: "Vashi Ertiga Taxi Booking",
      description:
        "Arrange practical and economical group transportation through Vashi Ertiga taxi booking assistance. Maruti Suzuki Ertiga offers versatile seating suitable for small families, corporate employees, groups of friends, airport transfers, and outstation journeys according to luggage requirements."
    },
    {
      name: "Vashi Swift Dzire Rental",
      description:
        "Choose Swift Dzire rental options in Vashi for economical city transportation and comfortable intercity journeys. This practical sedan suits individual passengers, business professionals, couples, and small families requiring airport drops, corporate appointments, or private outstation transfers."
    },
    {
      name: "Vashi Corporate Cab Service",
      description:
        "Simplify professional transportation with Vashi corporate cab service from DK Tours & Travels. Customised rental enquiries support businesses around International Infotech Park, APMC Market, and nearby commercial establishments for employee transfers, executive transportation, and scheduled meetings."
    },
    {
      name: "Vashi Family Trip Taxi",
      description:
        "Create enjoyable travel experiences with dedicated Vashi family trip taxi arrangements. Personalised rental packages allow families to plan comfortable journeys with children and senior citizens, including holiday luggage, meal breaks, temple visits, sightseeing excursions, and resort transfers."
    },
    {
      name: "Vashi Cab Fare",
      description:
        "Plan your transportation expenses effectively by requesting detailed Vashi cab fare quotations. Rental estimates depend on vehicle category, journey distance, pickup location, booking duration, highway tolls, parking expenses, driver allowances, and applicable additional travel charges."
    },
    {
      name: "Vashi Taxi Service Near Me",
      description:
        "Searching for convenient taxi service near Vashi? DK Tours & Travels assists passengers with transportation enquiries around Vashi Railway Station, Sector 17, APMC Market, Palm Beach Road, and neighbouring residential locations for local and outstation journeys."
    }
  ],

  tableData: [
    ["Cab Service in Vashi"],
    ["Vashi Cab Booking"],
    ["Taxi Service in Vashi"],
    ["Best Cab Service in Vashi"],
    ["Vashi Taxi Booking Online"],
    ["Affordable Cab Service Vashi"],
    ["24x7 Taxi Service Vashi"],
    ["Vashi Outstation Cab Service"],
    ["Vashi Airport Taxi Service"],
    ["Vashi to Mumbai Airport Cab"],
    ["Vashi Car Rental with Driver"],
    ["Vashi One Way Cab Service"],
    ["Vashi Round Trip Taxi"],
    ["Vashi Innova Crysta Cab"],
    ["Vashi Ertiga Taxi Booking"],
    ["Vashi Swift Dzire Rental"],
    ["Vashi Corporate Cab Service"],
    ["Vashi Family Trip Taxi"],
    ["Vashi Cab Fare"],
    ["Vashi Taxi Service Near Me"]
  ],

  whychoose: [
    {
      WhyChooseheading: "Comfortable And Affordable Cab Service In Vashi",
      WhyChoosedescription:
        "DK Tours & Travels helps passengers find suitable transportation for commercial appointments, everyday journeys, airport connections, and extended holidays. Flexible cab rental packages support business professionals, residential passengers, family groups, senior citizens, and personalised outstation travel requirements."
    },
    {
      WhyChooseheading: "Convenient Doorstep Cab Pickup Across Vashi And Navi Mumbai",
      WhyChoosedescription:
        "Choose your preferred pickup location around Vashi Sector 17, Sector 9, Sector 28, APMC Market, Palm Beach Road, or surrounding neighbourhoods. Advance reservations help coordinate residential pickups, railway station connections, office transfers, and suitable departure schedules."
    },
    {
      WhyChooseheading: "Multiple AC Sedan SUV Swift Dzire Ertiga Kia Carens And Innova Crysta Options",
      WhyChoosedescription:
        "Travel requirements vary according to passenger capacity, luggage space, journey distance, and comfort preferences. Explore economical Swift Dzire and Hyundai Aura sedans, practical Ertiga and Kia Carens MPVs, and premium Innova Crysta rental options according to availability."
    },
    {
      WhyChooseheading: "Transparent Vashi Cab Fare And Budget Friendly Taxi Rental Charges",
      WhyChoosedescription:
        "Make informed transportation decisions by reviewing detailed rental quotations before confirming your reservation. Understand vehicle charges, journey distances, rental durations, highway tolls, parking expenses, applicable driver allowances, and package inclusions according to your preferred travel itinerary."
    },
    {
      WhyChooseheading: "Dedicated Vashi Corporate Cab Service For Business And Commercial Establishments",
      WhyChoosedescription:
        "Support professional travel requirements with customised corporate transportation enquiries around International Infotech Park, APMC Market, Vashi commercial districts, and nearby business centres. Flexible arrangements suit employee transportation, executive transfers, client meetings, industrial visits, and corporate outings."
    },
    {
      WhyChooseheading: "Flexible Vashi One Way Round Trip And Outstation Cab Packages",
      WhyChoosedescription:
        "Personalise your transportation according to your travel schedule, destination, and return requirements. Explore direct one-way transfers, round-trip holidays, religious pilgrimages, multi-day sightseeing packages, and comfortable outstation journeys to Pune, Goa, Nashik, Shirdi, and other popular destinations."
    },
    {
      WhyChooseheading: "Convenient Mumbai Airport And Navi Mumbai Airport Taxi Service From Vashi",
      WhyChoosedescription:
        "Reduce transportation complications before your flight by arranging dedicated airport cab services from Vashi to either Mumbai International Airport or Navi Mumbai International Airport. Advance reservations help coordinate flight information, passenger luggage, pickup timings, and terminal transfers."
    },
    {
      WhyChooseheading: "Easy Online Vashi Cab Booking And Personalised Travel Assistance",
      WhyChoosedescription:
        "Organise your next journey conveniently through online cab reservation assistance from DK Tours & Travels. Provide your pickup address, travel dates, passenger count, preferred vehicle, destination information, and return requirements to receive a customised transportation quotation."
    }
  ]
};


const faqData = [
  {
    question: "Why consider a private Cab Service in Vashi for everyday travel?",
    answer: "Pune Taxi Service offers convenient transportation options for local commuting, airport drops, business meetings, and outstation holidays.",
  },
  {
    question: "Are taxis available near Vashi railway station and Inorbit Mall?",
    answer: "Pickup enquiries cover Vashi railway station, Inorbit Mall, Sector 17, Sector 9, and surrounding residential complexes.",
  },
  {
    question: "Heading to an exhibition at CIDCO Exhibition Centre?",
    answer: "Dedicated cab rentals can accommodate exhibition visits, corporate conferences, trade shows, and business events in Vashi.",
  },
  {
    question: "Which outstation routes are popular among Vashi residents?",
    answer: "Frequently preferred destinations include Pune, Shirdi, Nashik, Alibaug, Goa, Kolhapur, and Trimbakeshwar.",
  },
  {
    question: "Is a same-day return cab from Vashi to Pune possible?",
    answer: "Round-trip rental enquiries accommodate business appointments, personal visits, scheduled waiting periods, and return transportation.",
  },
  {
    question: "Does Vashi taxi hire include transportation to Mumbai Airport?",
    answer: "Passengers can request private transfers to Mumbai International Airport and Navi Mumbai International Airport according to flight schedules.",
  },
  {
    question: "Taking your family on a long-distance holiday from Vashi?",
    answer: "Ertiga, Innova Crysta, and Kia Carens offer suitable seating arrangements for family vacations and extended road trips.",
  },
  {
    question: "Could traders hire dedicated taxis for APMC Market visits?",
    answer: "Customised local rental packages may accommodate wholesale market visits, supplier meetings, and commercial transportation requirements.",
  },
  {
    question: "Will Vashi cab rental prices change for extended travel hours?",
    answer: "Additional hours, extra kilometres, waiting periods, and parking expenses may affect the final rental amount.",
  },
  {
    question: "Where should passengers enquire about advance taxi reservations in Vashi?",
    answer: "Connect with Pune Taxi Service to discuss your preferred car, departure schedule, destination, and estimated travel expenses.",
  },
];

const testimonials = [
  {
    id: 1,
    name: "Mr. Kaustubh Tandel",
    feedback: "Attending a trade exhibition in Vashi required scheduled transportation. The dedicated sedan rental option fitted my business itinerary.",
    rating: 5,
  },
  {
    id: 2,
    name: "Mrs. Vaidehi Mokal",
    feedback: "A relaxing family holiday in Alibaug was our preference. Pune Taxi Service explained suitable rental packages and convenient residential pickups.",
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
  "name": "Cab Service in Vashi",
  "image": "https://www.dktourstravels.com/assets/images/cab-service-in-vashi.webp",
  "description": "Discover convenient travel solutions with Cab Service in Vashi from DK Tours & Travels. Our personalized private car rental packages for shopping trips, business meetings and intercity travel include Swift Dzire, Ertiga, Toyota Rumion, Kia Carens and Innova Crysta. Arrange doorstep pickups from Vashi Railway Station, Sector 17, Palm Beach Road and nearby commercial areas. Enjoy professional drivers, comfortable airport transfers and flexible outstation bookings to Pune, Goa, Nashik, Alibaug and Shirdi.",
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
    "url": "https://www.dktourstravels.com/cab-service-in-vashi"
  }
};







  return (
    <div>



<Helmet>
  <title>Cab Service in Vashi | Personalized Private Car Rental Packages for Shopping Trips, Business Meetings and Intercity Travel | +91 7498222026</title>

  <meta
    name="description"
    content="Book Cab Service in Vashi with DK Tours & Travels for private car rentals, business meetings, airport transfers and comfortable outstation travel. Call +91 7498222026."
  />

  <meta
    name="keywords"
    content="Cab Service in Vashi, Vashi Cab Booking, Taxi Service in Vashi, Best Cab Service in Vashi, Vashi Taxi Booking Online, Affordable Cab Service Vashi, Vashi Outstation Cab Service, Vashi Airport Taxi Service, Vashi to Mumbai Airport Cab"
  />

  <link
    rel="canonical"
    href="https://www.dktourstravels.com/cab-service-in-vashi"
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
              <img src='/images/keyword/126.jpg' alt='img' className='img-fluid' />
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

export default Cabservicevashi;