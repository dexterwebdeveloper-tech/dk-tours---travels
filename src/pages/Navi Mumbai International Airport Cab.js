import BusRatesTable from './BusRatesTable';
import './smallkey.css';
import { Helmet } from 'react-helmet';
import FaqSection from './FAQKeyword';
import FleetHighway from './FleetHighway';
import ContactShowcase from './phoneToWhatsApp';
import TestimonialSectionKeyword from './TestimonialSectionKeyword';

function Navimumbaiinternatinalairport() {


const cardData = {
  keyword: "Navi Mumbai International Airport Cab",

  headingDescription:
    "DK Tours & Travels offers convenient Navi Mumbai International Airport Cab services for domestic and international passengers seeking comfortable airport pickups, departure drops, and outstation transportation. Arrange chauffeur-driven cab services connecting the airport with Vashi, Nerul, Kharghar, Panvel, Belapur, Thane, Mumbai, and popular destinations across Maharashtra. Choose economical Swift Dzire and Hyundai Aura sedans, spacious Ertiga and Kia Carens vehicles, or premium Innova Crysta transportation according to your passenger and luggage requirements. Flexible airport transfers, one-way journeys, round-trip packages, transparent fare quotations, and convenient online cab booking assistance help simplify your airport travel experience.",

  topPlaces: [
    {
      title: "Navi Mumbai International Airport",
      description:
        "Arrange comfortable transportation to and from Navi Mumbai International Airport with advance cab reservations. Personalised pickup and drop arrangements accommodate domestic passengers, international travellers, corporate executives, family groups, and passengers requiring convenient onward outstation transportation."
    },
    {
      title: "Ulwe",
      description:
        "Connect Navi Mumbai International Airport with Ulwe's residential societies, commercial establishments, and surrounding neighbourhoods through convenient cab transportation. Suitable rental arrangements accommodate airport arrivals, departure drops, family visits, business appointments, and residential destination transfers."
    },
    {
      title: "Panvel",
      description:
        "Travel conveniently between Navi Mumbai International Airport and Panvel's residential areas, railway station, hotels, and commercial locations. Flexible cab arrangements accommodate airport passengers, corporate travellers, family groups, and passengers continuing their journeys towards Pune and the Konkan region."
    },
    {
      title: "Kharghar",
      description:
        "Arrange comfortable airport transportation to Kharghar's residential societies, educational institutions, corporate establishments, and railway station. Personalised cab rental packages accommodate students, business professionals, family passengers, and international visitors requiring convenient airport pickup and drop arrangements."
    },
    {
      title: "CBD Belapur",
      description:
        "Connect Navi Mumbai International Airport with CBD Belapur's government offices, corporate establishments, commercial districts, and hotels. Chauffeur-driven cab arrangements accommodate executive transportation, business meetings, residential transfers, family journeys, and scheduled airport departure requirements."
    },
    {
      title: "Vashi",
      description:
        "Reach Vashi's prominent commercial markets, corporate offices, residential neighbourhoods, and railway station with comfortable airport cab transportation. Advance reservations accommodate passenger requirements, luggage capacity, flight schedules, hotel transfers, and convenient destination drops across surrounding locations."
    },
    {
      title: "Nerul",
      description:
        "Enjoy convenient airport transfers to Nerul's residential complexes, educational institutions, business establishments, and railway station. Suitable cab rental arrangements accommodate family passengers, corporate professionals, senior citizens, students, and travellers requiring comfortable transportation after their flights."
    },
    {
      title: "Thane",
      description:
        "Arrange direct airport cab transportation to Thane's residential neighbourhoods, commercial establishments, and industrial locations. Flexible transfer packages accommodate Ghodbunder Road, Majiwada, Manpada, Wagle Estate, and surrounding destinations for corporate appointments and family journeys."
    },
    {
      title: "Pune",
      description:
        "Continue your onward journey from Navi Mumbai International Airport to Pune with comfortable chauffeur-driven cab transportation. Suitable rental arrangements accommodate Hinjewadi, Wakad, Baner, Kharadi, Hadapsar, Viman Nagar, and prominent destinations across Pune and Pimpri Chinchwad."
    },
    {
      title: "Nashik",
      description:
        "Explore convenient airport-to-Nashik transportation for religious pilgrimages, corporate meetings, family visits, and vineyard holidays. Flexible outstation cab packages accommodate Trimbakeshwar Jyotirlinga Temple, Panchavati, Nashik Road, Satpur MIDC, Ambad MIDC, and surrounding destinations."
    }
  ],

  services: [
    {
      name: "Navi Mumbai International Airport Cab",
      description:
        "DK Tours & Travels provides Navi Mumbai International Airport cab rental arrangements for comfortable arrivals, scheduled departures, and onward outstation journeys. Choose suitable chauffeur-driven vehicles according to passenger count, luggage requirements, destination distance, and preferred transportation budget."
    },
    {
      name: "Navi Mumbai International Airport Taxi",
      description:
        "Travel conveniently to and from Navi Mumbai International Airport with dedicated private taxi transportation. Flexible rental packages accommodate residential transfers, hotel connections, corporate appointments, family journeys, and long-distance transportation to popular destinations across Maharashtra."
    },
    {
      name: "Navi Mumbai International Airport Cab Service",
      description:
        "Experience convenient airport cab service with personalised transportation arrangements from DK Tours & Travels. Advance reservations help coordinate flight schedules, passenger requirements, designated pickup locations, luggage capacity, destination addresses, and suitable vehicle availability for airport journeys."
    },
    {
      name: "Taxi Service Navi Mumbai International Airport",
      description:
        "Arrange comfortable taxi transportation connecting Navi Mumbai International Airport with surrounding residential and commercial destinations. Suitable rental packages accommodate Vashi, Nerul, Kharghar, Panvel, Belapur, Airoli, Thane, and extended outstation journeys according to your itinerary."
    },
    {
      name: "Book Cab Navi Mumbai International Airport",
      description:
        "Reserve suitable airport cab transportation before your scheduled flight arrival or departure. Share your travel date, flight information, passenger count, luggage requirements, pickup address, and destination details with DK Tours & Travels for personalised booking assistance."
    },
    {
      name: "Online Cab Booking Navi Mumbai International Airport",
      description:
        "Simplify your airport transportation planning through convenient online cab booking assistance. Submit your flight schedule, pickup requirements, passenger details, destination address, and preferred vehicle category to receive suitable rental quotations before confirming your airport transfer."
    },
    {
      name: "Best Cab Navi Mumbai International Airport",
      description:
        "Selecting the best airport cab involves reviewing vehicle condition, passenger comfort, luggage capacity, driver arrangements, pickup coordination, and fare transparency. Compare suitable transportation packages according to your flight schedule, destination requirements, and preferred travel budget."
    },
    {
      name: "Cheapest Cab Navi Mumbai International Airport",
      description:
        "Manage your airport transportation expenses by comparing economical cab rental quotations for Navi Mumbai International Airport. Explore Swift Dzire, Hyundai Aura, and other suitable sedan options according to passenger count, luggage requirements, journey distance, and applicable charges."
    },
    {
      name: "Reliable Taxi Navi Mumbai International Airport",
      description:
        "Prepare for your airport journey with advance taxi reservations and clear communication regarding flight schedules, pickup locations, and destination details. Confirming suitable vehicle availability, driver arrangements, and rental conditions beforehand helps ensure well-organised airport transportation."
    },
    {
      name: "Cab Service Navi Mumbai International Airport",
      description:
        "Connect Navi Mumbai International Airport with prominent residential neighbourhoods, corporate establishments, railway stations, and outstation destinations through comfortable cab transportation. Flexible rental arrangements accommodate individual travellers, family passengers, business executives, senior citizens, and international visitors."
    },
    {
      name: "Navi Mumbai International Airport Pickup Cab",
      description:
        "Continue your onward journey after landing at Navi Mumbai International Airport with prearranged pickup cab transportation. Advance reservations accommodate flight arrival information, designated meeting locations, passenger seating, luggage requirements, hotel transfers, and comfortable outstation destination drops."
    },
    {
      name: "Navi Mumbai International Airport Drop Cab",
      description:
        "Prepare for your upcoming domestic or international flight with convenient airport drop cab arrangements. Schedule suitable doorstep pickups according to journey distance, anticipated traffic conditions, passenger count, luggage capacity, and airline check-in requirements before departure."
    },
    {
      name: "Airport Pickup and Drop Navi Mumbai International Airport",
      description:
        "Organise complete airport pickup and drop transportation with flexible chauffeur-driven cab rental arrangements. Personalised packages accommodate residential transfers, hotel connections, corporate travel, family vacations, and coordinated return airport journeys according to your scheduled flight timings."
    },
    {
      name: "Innova Cab Navi Mumbai International Airport",
      description:
        "Choose Toyota Innova for comfortable airport transportation with spacious interiors and versatile passenger seating. Suitable rental arrangements accommodate family groups, corporate executives, senior citizens, international travellers, and passengers requiring extended outstation transportation from Navi Mumbai International Airport."
    },
    {
      name: "Innova Crysta Cab Navi Mumbai International Airport",
      description:
        "Experience premium cabin comfort and spacious passenger seating with Toyota Innova Crysta airport cab rental enquiries. Suitable transportation arrangements accommodate executive transfers, family holidays, international passenger arrivals, hotel connections, and comfortable long-distance journeys across Maharashtra."
    },
    {
      name: "Sedan Cab Navi Mumbai International Airport",
      description:
        "Explore economical sedan cab rental options for convenient Navi Mumbai International Airport transportation. Swift Dzire, Hyundai Aura, Toyota Etios, and Honda Amaze booking enquiries accommodate individual passengers, couples, corporate professionals, and small families according to luggage requirements."
    },
    {
      name: "SUV Cab Navi Mumbai International Airport",
      description:
        "Passengers requiring additional cabin space can explore suitable SUV and MPV airport transportation options. Flexible rental arrangements accommodate family groups, corporate travellers, international visitors, and passengers carrying additional luggage during airport transfers and extended outstation journeys."
    },
    {
      name: "Safe Cab Service Navi Mumbai International Airport",
      description:
        "Prioritise comfortable and responsible airport transportation by confirming vehicle condition, passenger seating, seat belt availability, and driver arrangements before departure. DK Tours & Travels assists passengers with advance reservations, pickup coordination, destination planning, and clear rental conditions."
    },
    {
      name: "AC Taxi Navi Mumbai International Airport",
      description:
        "Enjoy air-conditioned cabin comfort during airport transfers with suitable AC taxi rental arrangements. Explore economical sedans, spacious Ertiga and Kia Carens vehicles, and premium Innova Crysta transportation according to passenger count, luggage requirements, and destination preferences."
    },
    {
      name: "Airport Transfer Service Navi Mumbai International Airport",
      description:
        "Arrange convenient airport transfer services connecting Navi Mumbai International Airport with Mumbai, Thane, Pune, Nashik, Shirdi, Lonavala, and other destinations. Flexible chauffeur-driven rental packages accommodate business travel, family vacations, hotel transfers, and comfortable onward outstation journeys."
    }
  ],

  tableData: [
    ["Navi Mumbai International Airport Cab"],
    ["Navi Mumbai International Airport Taxi"],
    ["Navi Mumbai International Airport Cab Service"],
    ["Taxi Service Navi Mumbai International Airport"],
    ["Book Cab Navi Mumbai International Airport"],
    ["Online Cab Booking Navi Mumbai International Airport"],
    ["Best Cab Navi Mumbai International Airport"],
    ["Cheapest Cab Navi Mumbai International Airport"],
    ["Reliable Taxi Navi Mumbai International Airport"],
    ["Cab Service Navi Mumbai International Airport"],
    ["Navi Mumbai International Airport Pickup Cab"],
    ["Navi Mumbai International Airport Drop Cab"],
    ["Airport Pickup and Drop Navi Mumbai International Airport"],
    ["Innova Cab Navi Mumbai International Airport"],
    ["Innova Crysta Cab Navi Mumbai International Airport"],
    ["Sedan Cab Navi Mumbai International Airport"],
    ["SUV Cab Navi Mumbai International Airport"],
    ["Safe Cab Service Navi Mumbai International Airport"],
    ["AC Taxi Navi Mumbai International Airport"],
    ["Airport Transfer Service Navi Mumbai International Airport"]
  ],

  whychoose: [
    {
      WhyChooseheading: "Comfortable And Affordable Navi Mumbai International Airport Cab Service",
      WhyChoosedescription:
        "DK Tours & Travels helps passengers arrange comfortable airport transportation according to their flight schedules and destination requirements. Flexible rental packages accommodate domestic arrivals, international passengers, corporate executives, family travellers, and convenient onward outstation journeys."
    },
    {
      WhyChooseheading: "Convenient Navi Mumbai International Airport Pickup And Drop Service",
      WhyChoosedescription:
        "Simplify your airport arrival and departure transportation with advance cab reservations. Personalised booking assistance helps coordinate flight schedules, designated pickup locations, passenger requirements, luggage capacity, doorstep transfers, and suitable vehicle availability for your planned journey."
    },
    {
      WhyChooseheading: "Multiple AC Sedan SUV Ertiga Kia Carens Innova And Innova Crysta Cab Options",
      WhyChoosedescription:
        "Select suitable airport transportation according to passenger count, luggage requirements, and comfort preferences. Explore economical Swift Dzire and Hyundai Aura sedans, spacious Ertiga and Kia Carens vehicles, and premium Toyota Innova Crysta rental options."
    },
    {
      WhyChooseheading: "Transparent Navi Mumbai International Airport Cab Fare And Affordable Taxi Charges",
      WhyChoosedescription:
        "Plan your airport transportation budget with detailed fare quotations before confirming reservations. Review vehicle category, journey distance, booking duration, highway tolls, airport parking expenses, waiting charges, and applicable additional costs according to your travel requirements."
    },
    {
      WhyChooseheading: "Convenient Airport Cab Connectivity Across Mumbai Thane And Navi Mumbai",
      WhyChoosedescription:
        "Arrange comfortable airport transportation connecting Vashi, Nerul, Kharghar, Panvel, Belapur, Ulwe, Airoli, Thane, and Mumbai. Flexible transfer arrangements accommodate residential societies, corporate offices, commercial establishments, railway stations, hotels, and surrounding destinations according to your itinerary."
    },
    {
      WhyChooseheading: "Flexible One Way And Round Trip Outstation Cabs From Navi Mumbai International Airport",
      WhyChoosedescription:
        "Continue your onward journey to Pune, Nashik, Shirdi, Goa, Lonavala, Mahabaleshwar, and other popular destinations with flexible airport cab arrangements. Explore direct one-way transfers, complete round-trip packages, extended vacations, and coordinated return airport transportation."
    },
    {
      WhyChooseheading: "Comfortable Airport Transfer Service For Corporate Executives Families And International Passengers",
      WhyChoosedescription:
        "Organise professional and personal airport journeys with suitable chauffeur-driven transportation. Personalised rental arrangements accommodate corporate executives, international visitors, family passengers, senior citizens, business delegates, and tourists according to confirmed passenger seating, luggage capacity, and travel preferences."
    },
    {
      WhyChooseheading: "Easy Online Navi Mumbai International Airport Cab Booking And Advance Reservations",
      WhyChoosedescription:
        "Reserve your preferred airport transportation through convenient online booking assistance with DK Tours & Travels. Share your flight details, arrival or departure schedule, passenger count, pickup address, destination information, and preferred vehicle to receive personalised quotations."
    }
  ]
};



const faqData = [
  {
    question: "Arriving at Navi Mumbai International Airport and need private transportation?",
    answer: "Pune Taxi Service offers Navi Mumbai International Airport Cab booking options for residential drops, hotel transfers, corporate visits, and outstation journeys.",
  },
  {
    question: "Which nearby locations can passengers reach from Navi Mumbai Airport?",
    answer: "Airport transfer enquiries cover Ulwe, Panvel, Kharghar, Belapur, Nerul, Seawoods, Vashi, and surrounding residential areas.",
  },
  {
    question: "Are advance cab reservations recommended for early morning flights?",
    answer: "Pre-booking helps passengers coordinate departure timings, vehicle requirements, and airport arrival schedules without unnecessary last-minute arrangements.",
  },
  {
    question: "What happens if an arriving passenger's flight is delayed?",
    answer: "Inform the booking team about revised flight timings and confirm applicable waiting charges to coordinate your airport pickup.",
  },
  {
    question: "Which vehicles are suitable for international passengers carrying heavy luggage?",
    answer: "Innova Crysta, Ertiga, Kia Carens, and Force Urbania provide different seating and luggage arrangements for airport transportation.",
  },
  {
    question: "Can passengers travel directly from Navi Mumbai Airport to outstation destinations?",
    answer: "Direct outstation cab enquiries include Pune, Nashik, Shirdi, Goa, Kolhapur, Mahabaleshwar, and other popular destinations.",
  },
  {
    question: "Does airport transportation accommodate corporate executives and business delegates?",
    answer: "Dedicated corporate transfer arrangements can accommodate business meetings, conference venues, industrial visits, and hotel transportation.",
  },
  {
    question: "Are airport pickup and drop charges calculated differently?",
    answer: "Fare quotations depend on travel distance, vehicle category, airport parking, waiting duration, tolls, and selected rental arrangements.",
  },
  {
    question: "Could passengers arrange transportation between Mumbai's two international airports?",
    answer: "Inter-airport transfer enquiries accommodate journeys between Navi Mumbai International Airport and Chhatrapati Shivaji Maharaj International Airport.",
  },
  {
    question: "What information helps confirm a Navi Mumbai International Airport cab booking?",
    answer: "Share your flight details, travel date, terminal information, destination address, passenger count, and luggage requirements with Pune Taxi Service.",
  },
];

const testimonials = [
  {
    id: 1,
    name: "Mr. Siddhesh Patil",
    feedback: "After a lengthy international flight, private transportation to Kharghar was our priority. The airport cab arrangement suited our family's requirements.",
    rating: 5,
  },
  {
    id: 2,
    name: "Mrs. Manasi Bhoir",
    feedback: "Reaching the airport before an early departure required careful planning. Pune Taxi Service explained suitable vehicle options and advance booking arrangements.",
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
  "name": "Navi Mumbai International Airport Cab",
  "image": "https://www.dktourstravels.com/assets/images/navi-mumbai-international-airport-cab.webp",
  "description": "Arrive at your destination comfortably with Navi Mumbai International Airport Cab from DK Tours & Travels. Our personalized airport ground transportation services for domestic and international passengers feature Swift Dzire, Ertiga, Toyota Rumion, Kia Carens and Innova Crysta. Arrange convenient airport pickups and drops across Mumbai, Navi Mumbai, Thane, Pune and Nashik. Benefit from professional drivers, comfortable vehicles, flexible reservations and doorstep transfers for corporate travellers, tourists and families.",
  "brand": {
    "@type": "Brand",
    "name": "DK Tours & Travels"
  },
  "aggregateRating": {
    "@type": "AggregateRating",
    "ratingValue": "4.8",
    "ratingCount": "19642"
  },
  "offers": {
    "@type": "Offer",
    "priceCurrency": "INR",
    "availability": "https://schema.org/InStock",
    "url": "https://www.dktourstravels.com/navi-mumbai-international-airport-cab"
  }
};




  return (
    <div>


<Helmet>
  <title>Navi Mumbai International Airport Cab | Personalized Airport Ground Transportation Services for Domestic and International Passengers | +91 7498222026</title>

  <meta
    name="description"
    content="Book Navi Mumbai International Airport Cab with DK Tours & Travels for personalized airport transportation, doorstep transfers and outstation journeys. Call +91 7498222026."
  />

  <meta
    name="keywords"
    content="Navi Mumbai International Airport Cab, Navi Mumbai International Airport Taxi, Navi Mumbai International Airport Cab Service, Taxi Service Navi Mumbai International Airport, Book Cab Navi Mumbai International Airport, Online Cab Booking Navi Mumbai International Airport, Best Cab Navi Mumbai International Airport, Navi Mumbai Airport Ground Transportation"
  />

  <link
    rel="canonical"
    href="https://www.dktourstravels.com/navi-mumbai-international-airport-cab"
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
              <img src='/images/keyword/100.jpg' alt='img' className='img-fluid' />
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

export default Navimumbaiinternatinalairport;