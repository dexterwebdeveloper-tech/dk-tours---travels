import BusRatesTable from './BusRatesTable';
import './smallkey.css';
import { Helmet } from 'react-helmet';
import FaqSection from './FAQKeyword';
import FleetHighway from './FleetHighway';
import ContactShowcase from './phoneToWhatsApp';
import TestimonialSectionKeyword from './TestimonialSectionKeyword';

function Cabserviceinnewpanvel() {

const cardData = {
  keyword: "Cab Service in New Panvel",

  headingDescription:
    "DK Tours & Travels offers comfortable Cab Service in New Panvel for residents, working professionals, business travellers, and families planning convenient local or outstation journeys. With excellent road connectivity towards Mumbai, Pune, and the Konkan region, New Panvel is an ideal starting point for personalised road trips. Choose Swift Dzire, Hyundai Aura, Ertiga, Kia Carens, or Innova Crysta according to your passenger requirements. Arrange pickups from New Panvel residential sectors, Panvel Railway Station, and nearby locations. Explore airport transfers, corporate transportation, one-way taxis, round-trip holidays, and customised outstation packages with transparent fare quotations and online booking assistance.",

  topPlaces: [
    {
      title: "Matheran",
      description:
        "Escape to the peaceful hill station of Matheran, renowned for its scenic viewpoints, forest trails, and refreshing mountain atmosphere. Private cab transportation connects visitors with Neral or Dasturi Naka, from where permitted local transportation and walking routes are available."
    },
    {
      title: "Lonavala",
      description:
        "Enjoy a scenic road journey towards Lonavala's beautiful waterfalls, historic caves, mountain valleys, and popular resorts. Flexible cab packages suit family picnics, weekend holidays, corporate outings, and sightseeing excursions to Tiger Point, Bhushi Dam, and Karla Caves."
    },
    {
      title: "Mahabaleshwar",
      description:
        "Spend memorable holidays amidst Mahabaleshwar's strawberry farms, green valleys, scenic viewpoints, and pleasant mountain surroundings. Customised transportation allows visitors to explore Venna Lake, Arthur's Seat, Mapro Garden, Pratapgad Fort, and nearby Panchgani attractions."
    },
    {
      title: "Ganpatipule",
      description:
        "Experience the perfect combination of coastal relaxation and spiritual devotion at Ganpatipule. Dedicated outstation cab packages allow families to visit the sacred Ganpati Temple, beautiful beaches, traditional Konkan villages, and surrounding attractions along Maharashtra's picturesque coastline."
    },
    {
      title: "Shirdi",
      description:
        "Travel peacefully to Shri Sai Baba Samadhi Mandir with personalised pilgrimage transportation from New Panvel. Suitable cab arrangements help devotees organise temple visits, accommodation transfers, family religious journeys, and additional excursions to Shani Shingnapur."
    },
    {
      title: "Pune",
      description:
        "Reach Pune's technology parks, industrial establishments, educational institutions, and residential neighbourhoods through convenient intercity transportation. Private cab packages support business appointments, corporate meetings, student journeys, family visits, and transfers to Hinjewadi, Wakad, Kharadi, and Pimpri Chinchwad."
    },
    {
      title: "Harihareshwar",
      description:
        "Discover Harihareshwar's ancient temple, peaceful beaches, lush greenery, and scenic coastal surroundings. Flexible outstation transportation suits religious pilgrims, family holidaymakers, honeymoon couples, and visitors planning extended sightseeing journeys through Shrivardhan, Diveagar, and neighbouring Konkan destinations."
    },
    {
      title: "Goa",
      description:
        "Begin an exciting coastal adventure featuring Goa's beautiful beaches, historic churches, colourful markets, and tropical resorts. Personalised cab packages support family vacations, romantic getaways, corporate outings, resort transfers, and extended sightseeing across North and South Goa."
    },
    {
      title: "Grishneshwar Jyotirlinga Temple",
      description:
        "Embark on a sacred pilgrimage to Grishneshwar Jyotirlinga Temple near Ellora with comfortable private transportation. Multi-day cab packages suit family devotees, senior citizens, and religious groups combining spiritual journeys with visits to Ellora Caves and Daulatabad Fort."
    },
    {
      title: "Daman",
      description:
        "Explore Daman's picturesque beaches, Portuguese architectural heritage, historical forts, and relaxing coastal resorts. Customised outstation cab arrangements suit family vacations, business appointments, weekend getaways, and travellers planning additional excursions to nearby Vapi and Silvassa."
    }
  ],

  services: [
    {
      name: "Cab Service in New Panvel",
      description:
        "DK Tours & Travels provides cab service in New Panvel for residential journeys, corporate appointments, airport connections, and outstation vacations. Select suitable chauffeur-driven vehicles according to your destination, passenger count, luggage requirements, and preferred travel schedule."
    },
    {
      name: "New Panvel Cab Booking",
      description:
        "Get your transportation arrangements organised before departure through convenient New Panvel cab booking assistance. Share your residential pickup address, travel date, destination details, passenger requirements, and preferred vehicle category to receive a customised rental quotation."
    },
    {
      name: "Taxi Service in New Panvel",
      description:
        "Move comfortably between residential societies, shopping centres, educational institutions, and commercial establishments with private taxi service in New Panvel. Flexible transportation options support railway station connections, medical appointments, business visits, family outings, and everyday personal journeys."
    },
    {
      name: "Best Cab Service New Panvel",
      description:
        "Choosing the best cab service in New Panvel involves considering passenger comfort, vehicle suitability, fare transparency, and convenient pickup arrangements. DK Tours & Travels assists customers with transportation options that complement their individual journey requirements and travel budgets."
    },
    {
      name: "New Panvel Taxi Booking Online",
      description:
        "Reserve transportation from the convenience of your home or workplace through New Panvel taxi booking online assistance. Provide your pickup location, destination address, travel dates, passenger count, and vehicle preferences to explore suitable cab rental packages."
    },
    {
      name: "Affordable Cab Service New Panvel",
      description:
        "Plan economical transportation without overlooking passenger comfort through affordable cab rental enquiries in New Panvel. Compare sedan quotations, practical MPV options, journey distances, booking durations, one-way transfer packages, and applicable additional expenses before confirming your reservation."
    },
    {
      name: "24x7 Taxi Service New Panvel",
      description:
        "Passengers travelling for early morning flights, late-night appointments, or overnight outstation journeys can enquire about New Panvel taxi availability. Advance reservations help coordinate suitable vehicles, driver schedules, preferred pickup timings, and comfortable transfers to selected destinations."
    },
    {
      name: "New Panvel Outstation Cab",
      description:
        "Take advantage of New Panvel's convenient highway connectivity with customised outstation cab packages from DK Tours & Travels. Explore transportation arrangements to Pune, Goa, Nashik, Shirdi, Mahabaleshwar, and Konkan destinations for holidays, business journeys, and pilgrimages."
    },
    {
      name: "New Panvel Airport Taxi Service",
      description:
        "Organise convenient flight connections with New Panvel airport taxi service covering Mumbai International Airport and Navi Mumbai International Airport. Advance booking helps coordinate passenger luggage, flight information, suitable departure schedules, vehicle selection, and designated airport terminal transfers."
    },
    {
      name: "New Panvel to Mumbai Airport Cab",
      description:
        "Reach Chhatrapati Shivaji Maharaj International Airport directly from New Panvel with dedicated chauffeur-driven cab transportation. Suitable rental arrangements support international travellers, domestic passengers, corporate executives, and families requiring comfortable airport drops according to their flight schedules."
    },
    {
      name: "New Panvel Car Rental with Driver",
      description:
        "Enjoy the freedom to focus on business commitments, family activities, or sightseeing while a chauffeur manages the driving. New Panvel car rental with driver packages support local transportation, scheduled appointments, intercity transfers, and extended outstation journeys."
    },
    {
      name: "New Panvel One Way Taxi",
      description:
        "Arrange direct destination transportation without booking an immediate return journey through New Panvel one-way taxi packages. Flexible rental options suit airport drops, residential relocations, business appointments, educational journeys, extended vacations, and comfortable transfers across Maharashtra."
    },
    {
      name: "New Panvel Round Trip Cab",
      description:
        "Keep both your onward and return journeys organised with New Panvel round-trip cab packages. Customised transportation arrangements support family holidays, religious pilgrimages, corporate meetings, overnight accommodation stops, sightseeing excursions, and coordinated return journeys to New Panvel."
    },
    {
      name: "New Panvel Innova Crysta Rental",
      description:
        "Experience spacious cabin interiors and comfortable passenger seating with Toyota Innova Crysta rental arrangements in New Panvel. This premium MPV suits executive transportation, family vacations, airport passengers, senior citizens, and travellers planning extended highway journeys."
    },
    {
      name: "New Panvel Ertiga Cab Service",
      description:
        "Choose Maruti Suzuki Ertiga for practical passenger seating and economical transportation from New Panvel. Its versatile MPV configuration suits small families, employee groups, friends travelling together, airport transfers, and comfortable outstation road trips according to luggage requirements."
    },
    {
      name: "New Panvel Swift Dzire Taxi",
      description:
        "Swift Dzire taxi rental provides a practical transportation option for individual passengers, couples, working professionals, and small families. Explore economical New Panvel sedan packages for local appointments, airport drops, residential transfers, business meetings, and intercity journeys."
    },
    {
      name: "New Panvel Corporate Cab Service",
      description:
        "Support professional travel requirements with New Panvel corporate cab service from DK Tours & Travels. Customised rental enquiries accommodate businesses around Kalamboli, Taloja MIDC, and nearby commercial establishments for employee transportation, executive transfers, and scheduled meetings."
    },
    {
      name: "New Panvel Family Trip Taxi",
      description:
        "Make family vacations enjoyable with personalised New Panvel family trip taxi arrangements. Plan comfortable journeys with children and senior citizens, allowing for holiday luggage, scheduled meal breaks, temple visits, beach excursions, hill station sightseeing, and resort transfers."
    },
    {
      name: "New Panvel Cab Fare",
      description:
        "Understand your expected transportation expenses by requesting detailed New Panvel cab fare quotations. Rental estimates depend on vehicle category, journey distance, pickup location, booking duration, highway tolls, parking expenses, driver allowances, and applicable additional travel charges."
    },
    {
      name: "New Panvel Taxi Service Near Me",
      description:
        "Searching for convenient taxi service near New Panvel? DK Tours & Travels assists passengers with transportation enquiries around Panvel Railway Station, residential sectors, Khanda Colony, Kalamboli, and neighbouring locations for everyday journeys, airport transfers, and outstation travel."
    }
  ],

  tableData: [
    ["Cab Service in New Panvel"],
    ["New Panvel Cab Booking"],
    ["Taxi Service in New Panvel"],
    ["Best Cab Service New Panvel"],
    ["New Panvel Taxi Booking Online"],
    ["Affordable Cab Service New Panvel"],
    ["24x7 Taxi Service New Panvel"],
    ["New Panvel Outstation Cab"],
    ["New Panvel Airport Taxi Service"],
    ["New Panvel to Mumbai Airport Cab"],
    ["New Panvel Car Rental with Driver"],
    ["New Panvel One Way Taxi"],
    ["New Panvel Round Trip Cab"],
    ["New Panvel Innova Crysta Rental"],
    ["New Panvel Ertiga Cab Service"],
    ["New Panvel Swift Dzire Taxi"],
    ["New Panvel Corporate Cab Service"],
    ["New Panvel Family Trip Taxi"],
    ["New Panvel Cab Fare"],
    ["New Panvel Taxi Service Near Me"]
  ],

  whychoose: [
    {
      WhyChooseheading: "Comfortable And Affordable Cab Service In New Panvel",
      WhyChoosedescription:
        "DK Tours & Travels helps passengers arrange suitable transportation for everyday journeys, professional appointments, airport connections, and extended holidays. Flexible rental packages suit residential passengers, corporate executives, individual travellers, senior citizens, family groups, and personalised outstation travel requirements."
    },
    {
      WhyChooseheading: "Convenient Doorstep Cab Pickup Across New Panvel And Surrounding Locations",
      WhyChoosedescription:
        "Begin your journey from New Panvel East, New Panvel West, Khanda Colony, Panvel Railway Station, Kamothe, or surrounding neighbourhoods. Advance reservations help coordinate preferred residential pickup addresses, commercial office connections, passenger requirements, and convenient departure schedules."
    },
    {
      WhyChooseheading: "Multiple AC Sedan SUV Swift Dzire Ertiga Kia Carens And Innova Crysta Options",
      WhyChoosedescription:
        "Select transportation according to passenger capacity, luggage requirements, travel distance, and comfort preferences. Explore economical Swift Dzire and Hyundai Aura sedans, versatile Ertiga and Kia Carens MPVs, premium Innova Crysta, and suitable group transportation options according to availability."
    },
    {
      WhyChooseheading: "Transparent New Panvel Cab Fare And Budget Friendly Taxi Rental Charges",
      WhyChoosedescription:
        "Make informed transportation decisions by reviewing detailed rental quotations before confirming reservations. Understand vehicle charges, journey distances, rental durations, applicable kilometre rates, highway tolls, parking expenses, driver allowances, and package inclusions according to your selected travel itinerary."
    },
    {
      WhyChooseheading: "Dedicated New Panvel Corporate Cab Service For Business And Industrial Travel",
      WhyChoosedescription:
        "Coordinate professional transportation requirements for businesses around New Panvel, Kalamboli, Taloja MIDC, and nearby commercial districts. Customised corporate cab enquiries support employee pickup and drop arrangements, executive transfers, client meetings, industrial inspections, and scheduled intercity business journeys."
    },
    {
      WhyChooseheading: "Flexible New Panvel One Way Round Trip And Outstation Cab Packages",
      WhyChoosedescription:
        "New Panvel's highway connectivity makes it a convenient starting point for diverse road journeys. Explore direct one-way transfers, round-trip holidays, religious pilgrimages, multi-day sightseeing packages, and customised outstation transportation to Pune, Goa, Nashik, Shirdi, and Konkan destinations."
    },
    {
      WhyChooseheading: "Convenient Mumbai Airport And Navi Mumbai Airport Taxi Service From New Panvel",
      WhyChoosedescription:
        "Prepare for domestic and international flight connections with dedicated airport cab arrangements from New Panvel. Advance reservations help coordinate transportation to Mumbai International Airport or Navi Mumbai International Airport, including passenger luggage, flight schedules, pickup timings, and terminal transfers."
    },
    {
      WhyChooseheading: "Easy Online New Panvel Cab Booking And Personalised Travel Assistance",
      WhyChoosedescription:
        "Organise your upcoming local, corporate, or outstation journey through convenient online booking assistance with DK Tours & Travels. Provide your pickup address, travel dates, passenger count, preferred vehicle, destination details, and return requirements to receive customised transportation quotations."
    }
  ]
};


const faqData = [
  {
    question: "Which travel needs are covered by Cab Service in New Panvel?",
    answer: "Pune Taxi Service offers private cab rentals for airport transfers, residential travel, business appointments, religious tours, and outstation holidays.",
  },
  {
    question: "Staying in a residential society near New Panvel railway station?",
    answer: "Doorstep pickup enquiries cover New Panvel East, New Panvel West, Khanda Colony, Sukapur, and nearby residential sectors.",
  },
  {
    question: "Is New Panvel a convenient starting point for Konkan road trips?",
    answer: "Travellers can explore Shrivardhan, Diveagar, Dapoli, Murud, Ratnagiri, and Ganpatipule through customised outstation cab packages.",
  },
  {
    question: "Can passengers arrange direct transfers to Navi Mumbai International Airport?",
    answer: "Scheduled airport cab bookings can accommodate residential pickups, flight departure timings, passenger numbers, and luggage requirements.",
  },
  {
    question: "Which rental cars are suitable for small families in New Panvel?",
    answer: "Swift Dzire, Hyundai Aura, Ertiga, and Kia Carens offer practical transportation options for different family sizes.",
  },
  {
    question: "Travelling regularly from New Panvel to Taloja MIDC?",
    answer: "Customised employee transportation enquiries accommodate industrial visits, office commuting, shift schedules, and recurring pickup arrangements.",
  },
  {
    question: "Could a New Panvel taxi package include Karnala sightseeing?",
    answer: "Personalised local itineraries may include Karnala Bird Sanctuary, Gadeshwar Dam, and nearby recreational destinations, subject to access conditions.",
  },
  {
    question: "Are one-way cabs available from New Panvel to Pune?",
    answer: "Direct intercity transfer enquiries cover Hinjewadi, Wakad, Kothrud, Shivajinagar, Kharadi, and other Pune locations.",
  },
  {
    question: "Does New Panvel cab pricing vary for overnight journeys?",
    answer: "Night travel charges, driver allowances, rental duration, highway tolls, and additional kilometres may influence the final fare.",
  },
  {
    question: "What is the easiest way to reserve a New Panvel taxi?",
    answer: "Share your departure schedule, pickup address, destination, and preferred car with Pune Taxi Service to request a suitable quotation.",
  },
];

const testimonials = [
  {
    id: 1,
    name: "Mr. Ketan Gawankar",
    feedback: "A direct journey from Khanda Colony to Pune was essential for my office appointment. The sedan rental quotation suited my budget.",
    rating: 5,
  },
  {
    id: 2,
    name: "Mrs. Ruchita Kharat",
    feedback: "Discovering the beaches of Shrivardhan with our children was exciting. Pune Taxi Service explained spacious vehicles and flexible holiday packages.",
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
  "name": "Cab Service in New Panvel",
  "image": "https://www.dktourstravels.com/assets/images/cab-service-in-new-panvel.webp",
  "description": "Reach your destination comfortably with Cab Service in New Panvel from DK Tours & Travels. Our affordable door-to-door transportation packages for airport passengers and long-distance holiday travellers feature Swift Dzire, Ertiga, Toyota Rumion, Kia Carens and Innova Crysta. Arrange convenient pickups from New Panvel, Khanda Colony, Kamothe and Panvel Railway Station. Enjoy professional drivers, comfortable AC vehicles and flexible one-way or round-trip bookings to Pune, Goa, Mahabaleshwar, Alibaug and Shirdi.",
  "brand": {
    "@type": "Brand",
    "name": "DK Tours & Travels"
  },
  "aggregateRating": {
    "@type": "AggregateRating",
    "ratingValue": "4.8",
    "ratingCount": "21638"
  },
  "offers": {
    "@type": "Offer",
    "priceCurrency": "INR",
    "availability": "https://schema.org/InStock",
    "url": "https://www.dktourstravels.com/cab-service-in-new-panvel"
  }
};






  return (
    <div>




<Helmet>
  <title>Cab Service in New Panvel | Affordable Door-to-Door Transportation Packages for Airport Passengers and Long-Distance Holiday Travellers | +91 7498222026</title>

  <meta
    name="description"
    content="Book Cab Service in New Panvel with DK Tours & Travels for affordable door-to-door transportation, airport pickups and outstation holiday trips. Call +91 7498222026."
  />

  <meta
    name="keywords"
    content="Cab Service in New Panvel, New Panvel Cab Booking, Taxi Service in New Panvel, Best Cab Service New Panvel, New Panvel Taxi Booking Online, Affordable Cab Service New Panvel, 24x7 Taxi Service New Panvel, New Panvel Outstation Cab, New Panvel Airport Taxi"
  />

  <link
    rel="canonical"
    href="https://www.dktourstravels.com/cab-service-in-new-panvel"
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
              <img src='/images/keyword/129.jpg' alt='img' className='img-fluid' />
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

export default Cabserviceinnewpanvel;