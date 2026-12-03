import BusRatesTable from './BusRatesTable';
import './smallkey.css';
import { Helmet } from 'react-helmet';
import FaqSection from './FAQKeyword';
import FleetHighway from './FleetHighway';
import ContactShowcase from './phoneToWhatsApp';
import TestimonialSectionKeyword from './TestimonialSectionKeyword';

function Cabserviceincbdbelapur() {

const cardData = {
  keyword: "Cab Service in CBD Belapur",

  headingDescription:
    "Travel comfortably from Navi Mumbai's prominent commercial and administrative hub with Cab Service in CBD Belapur from DK Tours & Travels. Our chauffeur-driven transportation packages cater to government officials, corporate executives, business professionals, residential passengers, and families. Arrange convenient pickups from Belapur Railway Station, Konkan Bhavan, Sector 11, and surrounding locations. Select Swift Dzire, Hyundai Aura, Ertiga, Kia Carens, or Innova Crysta according to your travel preferences. From Mumbai Airport transfers and business appointments to weekend holidays and long-distance pilgrimages, explore flexible one-way and round-trip cab packages with transparent fare quotations and convenient online booking assistance.",

  topPlaces: [
    {
      title: "Mahabaleshwar",
      description:
        "Experience the refreshing mountain atmosphere of Mahabaleshwar, surrounded by beautiful valleys, strawberry plantations, and scenic viewpoints. Customised cab packages allow families and couples to explore Venna Lake, Wilson Point, Mapro Garden, and nearby Panchgani attractions."
    },
    {
      title: "Nashik",
      description:
        "Explore Nashik's fascinating combination of religious heritage, picturesque vineyards, historical monuments, and industrial establishments. Dedicated intercity transportation supports corporate appointments, family visits, temple pilgrimages, vineyard excursions, and sightseeing journeys around Panchavati and Pandavleni Caves."
    },
    {
      title: "Dapoli",
      description:
        "Relax along Dapoli's beautiful coastline, featuring peaceful beaches, traditional Konkan villages, coconut plantations, and scenic resorts. Private cab packages suit family vacations, honeymoon journeys, nature enthusiasts, and travellers exploring Karde, Ladghar, and Murud beaches."
    },
    {
      title: "Shirdi",
      description:
        "Begin a meaningful devotional journey to Shri Sai Baba Samadhi Mandir with comfortable transportation from CBD Belapur. Flexible pilgrimage arrangements help families and senior citizens coordinate temple visits, accommodation transfers, and additional excursions to Shani Shingnapur."
    },
    {
      title: "Pune",
      description:
        "Connect CBD Belapur with Pune's major technology parks, government establishments, educational institutions, and industrial destinations. Chauffeur-driven cab arrangements support official appointments, corporate meetings, family visits, student transportation, and convenient transfers to Hinjewadi, Kharadi, and Pimpri Chinchwad."
    },
    {
      title: "Tarkarli",
      description:
        "Discover Tarkarli's scenic beaches, coastal waters, traditional Malvani cuisine, and beautiful natural surroundings. Extended outstation cab packages suit family holidaymakers, honeymoon couples, adventure enthusiasts, and visitors planning sightseeing excursions to Sindhudurg Fort and nearby coastal attractions."
    },
    {
      title: "Trimbakeshwar",
      description:
        "Seek spiritual blessings at Trimbakeshwar Jyotirlinga Temple, located amidst the picturesque mountain surroundings near Nashik. Dedicated pilgrimage transportation supports family devotees, religious groups, senior citizens, temple rituals, and additional sightseeing journeys to nearby spiritual destinations."
    },
    {
      title: "Goa",
      description:
        "Enjoy memorable coastal experiences exploring Goa's sandy beaches, Portuguese architecture, lively markets, and tropical resorts. Flexible private cab packages accommodate family vacations, corporate outings, romantic holidays, and customised sightseeing itineraries throughout North and South Goa."
    },
    {
      title: "Ujjain",
      description:
        "Discover the spiritual heritage of Ujjain through visits to Mahakaleshwar Jyotirlinga Temple, Ram Ghat, and Kal Bhairav Temple. Multi-day pilgrimage transportation suits family devotees, senior citizens, religious groups, and travellers planning additional journeys to Omkareshwar."
    },
    {
      title: "Saputara",
      description:
        "Spend a peaceful holiday exploring Saputara's scenic mountain landscapes, beautiful lake, landscaped gardens, and refreshing viewpoints. Customised outstation transportation suits family vacations, romantic getaways, photography enthusiasts, and groups discovering Gujarat's charming hill station attractions."
    }
  ],

  services: [
    {
      name: "Cab Service in CBD Belapur",
      description:
        "DK Tours & Travels provides cab service in CBD Belapur for government office visits, corporate appointments, residential journeys, airport connections, and outstation travel. Choose suitable chauffeur-driven transportation according to passenger requirements, destination preferences, and travel schedules."
    },
    {
      name: "CBD Belapur Cab Booking",
      description:
        "Arrange transportation before your scheduled departure through convenient CBD Belapur cab booking assistance. Submit your residential or office pickup address, travel date, passenger count, destination information, and preferred vehicle category to receive a customised rental quotation."
    },
    {
      name: "Taxi Service in CBD Belapur",
      description:
        "Move conveniently between CBD Belapur's administrative offices, commercial establishments, residential sectors, and railway stations with private taxi transportation. Flexible rental arrangements support official appointments, shopping trips, medical visits, business meetings, and comfortable journeys across Navi Mumbai."
    },
    {
      name: "Best Cab Service CBD Belapur",
      description:
        "Well-maintained vehicles, passenger comfort, transparent quotations, and convenient pickup arrangements are important when comparing the best cab service in CBD Belapur. DK Tours & Travels helps customers explore suitable transportation packages according to their journey requirements."
    },
    {
      name: "CBD Belapur Taxi Booking Online",
      description:
        "Simplify your transportation reservations through CBD Belapur taxi booking online assistance. Share your preferred pickup location, departure schedule, passenger count, destination address, and vehicle preferences to explore suitable local transportation, airport transfers, and outstation rental packages."
    },
    {
      name: "Affordable Cab Service CBD Belapur",
      description:
        "Find economical transportation options that complement your personal or professional travel budget in CBD Belapur. Compare sedan rental quotations, practical MPV packages, journey distances, booking durations, one-way transfer expenses, and applicable additional charges before confirming reservations."
    },
    {
      name: "24x7 Taxi Service CBD Belapur",
      description:
        "Early morning flights, late-night office departures, and overnight outstation journeys require suitable transportation planning. Enquire about CBD Belapur taxi availability for your preferred timings, with advance reservations helping coordinate driver schedules, vehicle arrangements, and convenient pickups."
    },
    {
      name: "CBD Belapur Outstation Cab",
      description:
        "Discover popular destinations beyond Navi Mumbai with CBD Belapur outstation cab packages from DK Tours & Travels. Flexible rental arrangements cover Pune, Goa, Nashik, Shirdi, Mahabaleshwar, and other destinations for business visits, family vacations, and religious pilgrimages."
    },
    {
      name: "CBD Belapur Airport Taxi",
      description:
        "Prepare for your flight with dedicated CBD Belapur airport taxi arrangements covering Mumbai International Airport and Navi Mumbai International Airport. Advance reservations help coordinate passenger luggage, flight schedules, suitable departure timings, vehicle selection, and designated terminal transfers."
    },
    {
      name: "CBD Belapur to Mumbai Airport Cab",
      description:
        "Travel directly from CBD Belapur to Chhatrapati Shivaji Maharaj International Airport with comfortable chauffeur-driven cab transportation. Suitable rental arrangements support government officials, corporate executives, international visitors, domestic passengers, and families requiring convenient airport drops."
    },
    {
      name: "CBD Belapur Car Rental with Driver",
      description:
        "Attend official appointments, business meetings, family functions, and sightseeing excursions without managing driving responsibilities. CBD Belapur car rental with driver arrangements provide flexible transportation options for scheduled local journeys, intercity transfers, and extended outstation travel itineraries."
    },
    {
      name: "CBD Belapur One Way Cab",
      description:
        "Select direct destination transportation from CBD Belapur when immediate return travel is unnecessary. Flexible one-way cab packages suit airport drops, government office visits, business appointments, residential relocations, extended holidays, and convenient intercity journeys across different destinations."
    },
    {
      name: "CBD Belapur Round Trip Taxi",
      description:
        "Organise your complete travel schedule with CBD Belapur round-trip taxi packages covering onward and return transportation. Customised rental arrangements support official appointments, family vacations, religious pilgrimages, overnight accommodation stops, sightseeing excursions, and coordinated return journeys."
    },
    {
      name: "CBD Belapur Innova Cab Service",
      description:
        "Choose Toyota Innova or Innova Crysta for spacious cabin interiors and comfortable passenger transportation from CBD Belapur. These versatile MPVs suit government officials, corporate executives, family groups, international visitors, and travellers planning extended outstation road journeys."
    },
    {
      name: "CBD Belapur Ertiga Rental",
      description:
        "Enjoy practical passenger seating and economical transportation with Maruti Suzuki Ertiga rental arrangements in CBD Belapur. This versatile MPV suits small families, employee groups, corporate visitors, airport passengers, and comfortable outstation journeys according to luggage requirements."
    },
    {
      name: "CBD Belapur Swift Dzire Taxi",
      description:
        "For individual travellers, couples, and working professionals, Swift Dzire offers a practical sedan option for transportation from CBD Belapur. Explore economical rental packages for official appointments, airport drops, residential transfers, business meetings, and private intercity journeys."
    },
    {
      name: "CBD Belapur Corporate Cab Service",
      description:
        "Coordinate professional transportation requirements with CBD Belapur corporate cab service from DK Tours & Travels. Customised rental enquiries support businesses around Sector 11, commercial complexes, administrative offices, and nearby business centres for executive transfers and employee transportation."
    },
    {
      name: "CBD Belapur Family Trip Cab",
      description:
        "Create memorable holiday experiences with dedicated CBD Belapur family trip cab transportation. Personalised rental packages allow families to organise journeys with children and senior citizens, including holiday luggage, scheduled rest breaks, temple visits, and comfortable sightseeing excursions."
    },
    {
      name: "CBD Belapur Taxi Fare",
      description:
        "Calculate your expected transportation expenses by requesting detailed CBD Belapur taxi fare quotations. Rental estimates depend on vehicle category, pickup location, journey distance, booking duration, highway tolls, parking expenses, driver allowances, and applicable additional charges."
    },
    {
      name: "CBD Belapur Cab Service Near Me",
      description:
        "Searching for convenient cab service near CBD Belapur? DK Tours & Travels assists passengers with transportation enquiries around Belapur Railway Station, Konkan Bhavan, Sector 11, Sector 15, and neighbouring residential locations for local and outstation journeys."
    }
  ],

  tableData: [
    ["Cab Service in CBD Belapur"],
    ["CBD Belapur Cab Booking"],
    ["Taxi Service in CBD Belapur"],
    ["Best Cab Service CBD Belapur"],
    ["CBD Belapur Taxi Booking Online"],
    ["Affordable Cab Service CBD Belapur"],
    ["24x7 Taxi Service CBD Belapur"],
    ["CBD Belapur Outstation Cab"],
    ["CBD Belapur Airport Taxi"],
    ["CBD Belapur to Mumbai Airport Cab"],
    ["CBD Belapur Car Rental with Driver"],
    ["CBD Belapur One Way Cab"],
    ["CBD Belapur Round Trip Taxi"],
    ["CBD Belapur Innova Cab Service"],
    ["CBD Belapur Ertiga Rental"],
    ["CBD Belapur Swift Dzire Taxi"],
    ["CBD Belapur Corporate Cab Service"],
    ["CBD Belapur Family Trip Cab"],
    ["CBD Belapur Taxi Fare"],
    ["CBD Belapur Cab Service Near Me"]
  ],

  whychoose: [
    {
      WhyChooseheading: "Comfortable And Affordable Cab Service In CBD Belapur",
      WhyChoosedescription:
        "DK Tours & Travels helps passengers organise suitable transportation for administrative visits, business appointments, residential journeys, airport connections, and extended holidays. Flexible rental packages accommodate government officials, corporate executives, individual travellers, family groups, and personalised outstation travel requirements."
    },
    {
      WhyChooseheading: "Convenient Doorstep Cab Pickup Across CBD Belapur And Navi Mumbai",
      WhyChoosedescription:
        "Choose your preferred pickup address around Konkan Bhavan, Belapur Railway Station, Sector 11, Sector 15, Sector 20, or nearby residential neighbourhoods. Advance reservations help coordinate official appointments, residential pickups, corporate office connections, and convenient departure schedules."
    },
    {
      WhyChooseheading: "Multiple AC Sedan SUV Swift Dzire Ertiga Kia Carens And Innova Crysta Options",
      WhyChoosedescription:
        "Different passenger requirements deserve suitable vehicle configurations and cabin space. Explore economical Swift Dzire and Hyundai Aura sedans, practical Ertiga and Kia Carens MPVs, and premium Innova Crysta rentals according to passenger capacity, luggage requirements, and journey duration."
    },
    {
      WhyChooseheading: "Transparent CBD Belapur Taxi Fare And Budget Friendly Cab Rental Charges",
      WhyChoosedescription:
        "Plan your personal and professional transportation expenses with detailed rental quotations before confirming reservations. Review vehicle charges, journey distances, rental durations, highway tolls, parking expenses, applicable driver allowances, and package inclusions according to your selected travel itinerary."
    },
    {
      WhyChooseheading: "Dedicated CBD Belapur Corporate Cab Service For Business And Government Office Visits",
      WhyChoosedescription:
        "Professional transportation planning helps passengers manage important administrative and corporate commitments. Customised cab enquiries support government office visits, executive transfers, employee transportation, client meetings, business conferences, and scheduled appointments around CBD Belapur's prominent commercial and administrative establishments."
    },
    {
      WhyChooseheading: "Flexible CBD Belapur One Way Round Trip And Outstation Cab Packages",
      WhyChoosedescription:
        "Customise your transportation according to preferred destinations, travel duration, and return requirements. Explore direct one-way transfers, extended round-trip holidays, religious pilgrimages, corporate outings, and multi-day sightseeing journeys to Pune, Goa, Nashik, Shirdi, and other popular destinations."
    },
    {
      WhyChooseheading: "Convenient Mumbai Airport And Navi Mumbai Airport Taxi Transfers From CBD Belapur",
      WhyChoosedescription:
        "Organise important flight connections with dedicated airport transportation arrangements from CBD Belapur to either Mumbai International Airport or Navi Mumbai International Airport. Advance reservations help coordinate flight information, passenger luggage, suitable pickup timings, vehicle selection, and terminal transfers."
    },
    {
      WhyChooseheading: "Easy Online CBD Belapur Cab Booking And Personalised Travel Assistance",
      WhyChoosedescription:
        "Reserve transportation for your upcoming personal or professional journey through online booking assistance with DK Tours & Travels. Provide your pickup address, travel dates, passenger count, preferred vehicle, destination details, and return requirements to receive customised rental quotations."
    }
  ]
};


const faqData = [
  {
    question: "What journeys can be arranged through Cab Service in CBD Belapur?",
    answer: "Pune Taxi Service offers taxi rental options for administrative visits, corporate travel, airport transfers, family outings, and outstation journeys.",
  },
  {
    question: "Attending an appointment at Konkan Bhavan or CIDCO Bhavan?",
    answer: "Local cab bookings can accommodate government office visits, official appointments, commercial meetings, and scheduled return transfers.",
  },
  {
    question: "From which CBD Belapur locations can passengers request pickups?",
    answer: "Pickup enquiries cover Belapur railway station, Sector 11, Sector 15, Sector 20, Parsik Hill, and nearby residential societies.",
  },
  {
    question: "Where can families spend their holidays outside CBD Belapur?",
    answer: "Private outstation taxis suit vacations to Dapoli, Panchgani, Bhandardara, Ganpatipule, Goa, and Harihareshwar.",
  },
  {
    question: "Is dedicated transportation suitable for Belapur to Pune business trips?",
    answer: "Professionals can request intercity cab packages for meetings in Baner, Hinjewadi, Shivajinagar, Magarpatta, and Pimpri Chinchwad.",
  },
  {
    question: "Which vehicle category suits executive travel from CBD Belapur?",
    answer: "Swift Dzire, Hyundai Aura, Kia Carens, and Innova Crysta accommodate different executive transportation preferences and passenger requirements.",
  },
  {
    question: "Leaving CBD Belapur for Navi Mumbai International Airport?",
    answer: "Advance airport taxi bookings help coordinate residential pickups, luggage requirements, and scheduled flight departures.",
  },
  {
    question: "Could passengers combine several local destinations in one booking?",
    answer: "Customised hourly rental packages may accommodate banking appointments, shopping trips, office visits, and personal errands.",
  },
  {
    question: "Are overnight outstation journeys charged separately?",
    answer: "Night travel expenses, driver allowances, additional kilometres, and overnight halt charges depend on the agreed rental package.",
  },
  {
    question: "How should residents confirm their CBD Belapur taxi reservation?",
    answer: "Discuss your journey details, preferred vehicle, departure schedule, and fare inclusions with Pune Taxi Service before confirming transportation.",
  },
];

const testimonials = [
  {
    id: 1,
    name: "Mr. Abhay Mhatre",
    feedback: "Official appointments near Konkan Bhavan required scheduled transportation. The customised local cab rental option suited my itinerary.",
    rating: 5,
  },
  {
    id: 2,
    name: "Mrs. Anjali Gharat",
    feedback: "Our coastal vacation to Harihareshwar required a spacious family car. Pune Taxi Service explained suitable rental packages and convenient pickup arrangements.",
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
  "name": "Cab Service in CBD Belapur",
  "image": "https://www.dktourstravels.com/assets/images/cab-service-in-cbd-belapur.webp",
  "description": "Managing business appointments or planning a family outing becomes convenient with Cab Service in CBD Belapur from DK Tours & Travels. Our professional chauffeur-driven car rental packages for commercial travel and airport connectivity feature Swift Dzire, Ertiga, Toyota Rumion, Kia Carens and Innova Crysta. Arrange doorstep pickups from Belapur Railway Station, Sector 11, commercial complexes and residential areas. Enjoy comfortable transportation, flexible departure schedules and outstation journeys to Pune, Alibaug, Nashik, Goa and Shirdi.",
  "brand": {
    "@type": "Brand",
    "name": "DK Tours & Travels"
  },
  "aggregateRating": {
    "@type": "AggregateRating",
    "ratingValue": "4.8",
    "ratingCount": "20483"
  },
  "offers": {
    "@type": "Offer",
    "priceCurrency": "INR",
    "availability": "https://schema.org/InStock",
    "url": "https://www.dktourstravels.com/cab-service-in-cbd-belapur"
  }
};




  return (
    <div>


<Helmet>
  <title>Cab Service in CBD Belapur | Professional Chauffeur-Driven Car Rental Packages for Commercial Travel and Airport Connectivity | +91 7498222026</title>

  <meta
    name="description"
    content="Choose Cab Service in CBD Belapur from DK Tours & Travels for chauffeur-driven car rentals, commercial travel, airport transfers and outstation trips. Call +91 7498222026."
  />

  <meta
    name="keywords"
    content="Cab Service in CBD Belapur, CBD Belapur Cab Booking, Taxi Service in CBD Belapur, Best Cab Service CBD Belapur, CBD Belapur Taxi Booking Online, Affordable Cab Service CBD Belapur, CBD Belapur Outstation Cab, CBD Belapur Airport Taxi, CBD Belapur Car Rental"
  />

  <link
    rel="canonical"
    href="https://www.dktourstravels.com/cab-service-in-cbd-belapur"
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
              <img src='/images/keyword/128.jpg' alt='img' className='img-fluid' />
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

export default Cabserviceincbdbelapur;