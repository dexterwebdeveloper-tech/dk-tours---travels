import BusRatesTable from './BusRatesTable';
import './smallkey.css';
import { Helmet } from 'react-helmet';
import FaqSection from './FAQKeyword';
import FleetHighway from './FleetHighway';
import ContactShowcase from './phoneToWhatsApp';
import TestimonialSectionKeyword from './TestimonialSectionKeyword';

function Cabserviceinkopar() {

const cardData = {
  keyword: "Cab Service in Kopar Khairane",

  headingDescription:
    "DK Tours & Travels offers convenient Cab Service in Kopar Khairane for local journeys, airport transfers, corporate transportation, and outstation trips across Maharashtra and beyond. Residents, IT professionals, business executives, and families can explore comfortable chauffeur-driven vehicles, including Swift Dzire, Hyundai Aura, Ertiga, Kia Carens, and Innova Crysta. Arrange doorstep pickups from Kopar Khairane, Ghansoli, Mahape MIDC, and surrounding Navi Mumbai locations. Whether travelling to Mumbai Airport, Pune, Goa, Shirdi, or Nashik, choose flexible one-way and round-trip packages with transparent fare quotations, personalised travel schedules, and convenient online cab booking assistance.",

  topPlaces: [
    {
      title: "Lonavala",
      description:
        "Take a refreshing break from city life in Lonavala, surrounded by scenic valleys, waterfalls, historic caves, and beautiful mountain landscapes. Private cab packages suit family picnics, weekend holidays, corporate retreats, and relaxing resort stays."
    },
    {
      title: "Shirdi",
      description:
        "Plan a spiritual journey to Shri Sai Baba Samadhi Mandir with comfortable transportation from Kopar Khairane. Customised pilgrimage packages suit family devotees, senior citizens, religious groups, and visitors planning additional excursions to Shani Shingnapur."
    },
    {
      title: "Pune",
      description:
        "Connect with Pune's prominent business districts, IT parks, educational institutions, and industrial establishments through dedicated intercity cab transportation. Flexible travel arrangements support corporate meetings, student transfers, family visits, airport connections, and cultural sightseeing."
    },
    {
      title: "Goa",
      description:
        "Spend memorable holidays exploring Goa's sandy beaches, tropical landscapes, Portuguese architecture, and beautiful coastal resorts. Personalised outstation cab packages suit honeymoon couples, family travellers, corporate groups, and visitors planning extended North and South Goa sightseeing."
    },
    {
      title: "Bhandardara",
      description:
        "Enjoy peaceful natural surroundings at Bhandardara, featuring Arthur Lake, Randha Falls, mountain scenery, and picturesque camping destinations. Dedicated cab transportation suits nature enthusiasts, photography groups, families, and travellers seeking refreshing weekend escapes."
    },
    {
      title: "Trimbakeshwar",
      description:
        "Experience the spiritual significance of Trimbakeshwar Jyotirlinga Temple near Nashik. Comfortable pilgrimage transportation allows devotees to organise temple visits, family religious journeys, accommodation transfers, and optional sightseeing excursions to Panchavati and surrounding spiritual destinations."
    },
    {
      title: "Harihareshwar",
      description:
        "Combine coastal relaxation with spiritual experiences at Harihareshwar, known for its ancient temple, scenic beaches, and peaceful Konkan surroundings. Customised cab itineraries suit family vacations, religious visits, honeymoon journeys, and extended coastal sightseeing trips."
    },
    {
      title: "Mahabaleshwar",
      description:
        "Discover refreshing mountain weather, strawberry farms, scenic viewpoints, and picturesque valleys in Mahabaleshwar. Flexible private cab packages allow travellers to explore Venna Lake, Arthur's Seat, Panchgani, Mapro Garden, and nearby historical attractions."
    },
    {
      title: "Grishneshwar Jyotirlinga Temple",
      description:
        "Visit the revered Grishneshwar Jyotirlinga Temple near Ellora for a meaningful spiritual experience. Dedicated outstation transportation suits family devotees, senior citizens, religious groups, and travellers combining pilgrimage journeys with nearby Ellora Caves sightseeing."
    },
    {
      title: "Statue of Unity",
      description:
        "Explore the impressive Statue of Unity in Gujarat alongside scenic Narmada River landscapes and surrounding tourist attractions. Multi-day cab packages suit family vacations, educational excursions, group holidays, and travellers discovering Gujarat's cultural heritage."
    }
  ],

  services: [
    {
      name: "Cab Service in Kopar Khairane",
      description:
        "DK Tours & Travels provides cab service arrangements in Kopar Khairane for residential pickups, business meetings, airport transfers, and outstation journeys. Select suitable chauffeur-driven transportation according to your passenger count, destination, luggage requirements, and travel schedule."
    },
    {
      name: "Kopar Khairane Cab Booking",
      description:
        "Organise your upcoming journey through convenient Kopar Khairane cab booking assistance. Share your residential or office pickup address, travel date, passenger requirements, preferred vehicle category, and destination information to receive a personalised transportation quotation."
    },
    {
      name: "Taxi Service in Kopar Khairane",
      description:
        "Make everyday transportation convenient with private taxi service in Kopar Khairane. Suitable rental arrangements support shopping trips, hospital visits, corporate appointments, railway station connections, family outings, and comfortable journeys across Navi Mumbai and surrounding cities."
    },
    {
      name: "Best Cab Service Kopar Khairane",
      description:
        "Finding the best cab service in Kopar Khairane involves comparing vehicle condition, passenger comfort, driver arrangements, fare transparency, and booking flexibility. DK Tours & Travels assists customers with suitable transportation choices according to individual travel requirements."
    },
    {
      name: "Kopar Khairane Taxi Booking Online",
      description:
        "Simplify your transportation planning through Kopar Khairane taxi booking online assistance. Provide your pickup location, departure date, destination address, passenger count, and preferred vehicle to explore suitable local taxi, airport transfer, or outstation rental packages."
    },
    {
      name: "Affordable Cab Service Kopar Khairane",
      description:
        "Manage your transportation expenses by exploring affordable cab rental quotations in Kopar Khairane. Compare economical sedan options, practical MPV rentals, journey distances, booking durations, one-way packages, and applicable additional charges before confirming your preferred reservation."
    },
    {
      name: "24x7 Taxi Service Kopar Khairane",
      description:
        "Passengers requiring early morning departures, late-night airport transfers, or overnight outstation journeys can enquire about suitable taxi arrangements in Kopar Khairane. Advance reservations help coordinate driver schedules, vehicle availability, pickup timings, and destination requirements."
    },
    {
      name: "Kopar Khairane Outstation Cab",
      description:
        "Explore destinations beyond Navi Mumbai with dedicated Kopar Khairane outstation cab transportation. Customised rental packages cover Pune, Goa, Nashik, Shirdi, Mahabaleshwar, Kolhapur, and other popular locations for family holidays, religious tours, and professional journeys."
    },
    {
      name: "Kopar Khairane Airport Taxi",
      description:
        "Arrange convenient airport taxi transportation from Kopar Khairane to Chhatrapati Shivaji Maharaj International Airport or Navi Mumbai International Airport. Advance booking assistance helps coordinate flight schedules, passenger luggage, suitable departure timings, and designated airport terminal drops."
    },
    {
      name: "Kopar Khairane to Mumbai Airport Cab",
      description:
        "Reach Mumbai Airport from Kopar Khairane with dedicated chauffeur-driven cab transportation. Suitable vehicle arrangements support domestic passengers, international travellers, corporate executives, family groups, and individuals requiring comfortable airport transfers according to their flight departure schedules."
    },
    {
      name: "Kopar Khairane Car Rental with Driver",
      description:
        "Enjoy flexible transportation without the responsibility of driving through Kopar Khairane car rental with driver arrangements. Choose suitable vehicles for business appointments, local sightseeing, family vacations, extended outstation journeys, and personalised multi-day travel itineraries."
    },
    {
      name: "Kopar Khairane One Way Cab",
      description:
        "Choose direct one-way cab transportation from Kopar Khairane when immediate return travel is unnecessary. Flexible rental packages suit airport drops, residential transfers, corporate appointments, student transportation, extended holidays, and convenient destination drops across different cities."
    },
    {
      name: "Kopar Khairane Round Trip Taxi",
      description:
        "Organise your complete journey with Kopar Khairane round-trip taxi packages tailored to your return requirements. Suitable transportation arrangements cover family vacations, religious pilgrimages, corporate meetings, sightseeing excursions, overnight stays, and coordinated return journeys."
    },
    {
      name: "Kopar Khairane Innova Cab Service",
      description:
        "Experience spacious passenger seating with Toyota Innova and Innova Crysta cab rental arrangements in Kopar Khairane. These versatile MPVs suit family holidays, corporate executives, senior citizens, airport passengers, and travellers requiring comfortable long-distance transportation."
    },
    {
      name: "Kopar Khairane Ertiga Rental",
      description:
        "Balance passenger comfort and transportation costs with Maruti Suzuki Ertiga rental options in Kopar Khairane. Its practical MPV configuration suits small families, groups of friends, working professionals, airport transfers, and economical outstation road journeys."
    },
    {
      name: "Kopar Khairane Swift Dzire Taxi",
      description:
        "Select Maruti Suzuki Swift Dzire for economical local transportation and comfortable intercity journeys from Kopar Khairane. This practical sedan suits individual passengers, couples, corporate professionals, and small families requiring airport drops or private outstation transfers."
    },
    {
      name: "Kopar Khairane Corporate Cab Service",
      description:
        "Support professional transportation requirements with Kopar Khairane corporate cab service from DK Tours & Travels. Customised booking arrangements suit businesses around Mahape MIDC, Ghansoli, and Reliance Corporate Park for employee transportation, executive transfers, and scheduled meetings."
    },
    {
      name: "Kopar Khairane Family Trip Taxi",
      description:
        "Spend quality time with your loved ones through dedicated Kopar Khairane family trip taxi transportation. Flexible rental packages suit children, senior citizens, holiday luggage, planned meal breaks, temple visits, beach vacations, and comfortable resort transfers."
    },
    {
      name: "Kopar Khairane Cab Fare",
      description:
        "Request detailed Kopar Khairane cab fare quotations according to your journey requirements. Estimated transportation expenses depend on vehicle category, pickup location, destination distance, rental duration, highway tolls, parking expenses, and applicable additional charges."
    },
    {
      name: "Kopar Khairane Taxi Service Near Me",
      description:
        "Searching for convenient taxi service near Kopar Khairane? DK Tours & Travels assists passengers with transportation enquiries across nearby residential societies, railway stations, commercial establishments, and surrounding Navi Mumbai neighbourhoods for local journeys and outstation travel."
    }
  ],

  tableData: [
    ["Cab Service in Kopar Khairane"],
    ["Kopar Khairane Cab Booking"],
    ["Taxi Service in Kopar Khairane"],
    ["Best Cab Service Kopar Khairane"],
    ["Kopar Khairane Taxi Booking Online"],
    ["Affordable Cab Service Kopar Khairane"],
    ["24x7 Taxi Service Kopar Khairane"],
    ["Kopar Khairane Outstation Cab"],
    ["Kopar Khairane Airport Taxi"],
    ["Kopar Khairane to Mumbai Airport Cab"],
    ["Kopar Khairane Car Rental with Driver"],
    ["Kopar Khairane One Way Cab"],
    ["Kopar Khairane Round Trip Taxi"],
    ["Kopar Khairane Innova Cab Service"],
    ["Kopar Khairane Ertiga Rental"],
    ["Kopar Khairane Swift Dzire Taxi"],
    ["Kopar Khairane Corporate Cab Service"],
    ["Kopar Khairane Family Trip Taxi"],
    ["Kopar Khairane Cab Fare"],
    ["Kopar Khairane Taxi Service Near Me"]
  ],

  whychoose: [
    {
      WhyChooseheading: "Comfortable And Affordable Cab Service In Kopar Khairane",
      WhyChoosedescription:
        "DK Tours & Travels helps passengers organise convenient transportation for everyday journeys, airport connections, corporate appointments, and extended holidays. Flexible cab rental packages suit individual travellers, family groups, senior citizens, working professionals, and personalised outstation travel requirements."
    },
    {
      WhyChooseheading: "Convenient Doorstep Cab Pickup Across Kopar Khairane And Navi Mumbai",
      WhyChoosedescription:
        "Begin your journey from Kopar Khairane, Ghansoli, Bonkode, Mahape, Vashi, or surrounding neighbourhoods. Advance booking arrangements help coordinate residential society pickups, railway station connections, corporate office transfers, preferred departure schedules, and convenient destination drops."
    },
    {
      WhyChooseheading: "Multiple AC Sedan SUV Swift Dzire Ertiga Kia Carens And Innova Crysta Options",
      WhyChoosedescription:
        "Find suitable transportation according to passenger count, luggage capacity, journey duration, and comfort preferences. Explore economical Swift Dzire and Hyundai Aura sedans, spacious Ertiga and Kia Carens vehicles, premium Innova Crysta, and suitable group transportation enquiries."
    },
    {
      WhyChooseheading: "Transparent Kopar Khairane Cab Fare And Affordable Taxi Rental Charges",
      WhyChoosedescription:
        "Understand your transportation expenses before confirming a cab reservation. Detailed rental quotations help passengers review vehicle category, journey distance, booking duration, applicable kilometre rates, highway tolls, parking expenses, and driver allowances according to their itinerary."
    },
    {
      WhyChooseheading: "Dedicated Kopar Khairane Corporate Cab Service For IT Companies And Industrial Employees",
      WhyChoosedescription:
        "Organise professional transportation for businesses around Mahape MIDC, Millennium Business Park, Ghansoli, and nearby commercial districts. Customised rental enquiries support employee pickup and drop requirements, executive transportation, corporate meetings, business appointments, and company outings."
    },
    {
      WhyChooseheading: "Flexible Kopar Khairane One Way Round Trip And Outstation Cab Packages",
      WhyChoosedescription:
        "Choose transportation arrangements that complement your journey schedule and return requirements. Explore direct one-way transfers, extended round-trip vacations, multi-day sightseeing packages, religious pilgrimages, and comfortable outstation transportation to Pune, Goa, Nashik, Shirdi, and other destinations."
    },
    {
      WhyChooseheading: "Convenient Mumbai Airport And Navi Mumbai Airport Taxi Service From Kopar Khairane",
      WhyChoosedescription:
        "Simplify your airport journey with dedicated private transportation from Kopar Khairane to Mumbai International Airport or Navi Mumbai International Airport. Advance reservations help coordinate flight schedules, passenger seating, luggage requirements, pickup locations, and suitable terminal transfers."
    },
    {
      WhyChooseheading: "Easy Online Kopar Khairane Taxi Booking And Advance Cab Reservations",
      WhyChoosedescription:
        "Reserve your preferred local or outstation transportation through convenient online booking assistance with DK Tours & Travels. Share your pickup address, travel dates, passenger count, vehicle preferences, destination details, and return requirements to receive customised rental quotations."
    }
  ]
};


const faqData = [
  {
    question: "Searching for a convenient Cab Service in Kopar Khairane?",
    answer: "Pune Taxi Service offers local and outstation cab rental options for residential travel, office commutes, airport transfers, and family outings.",
  },
  {
    question: "Can residents arrange taxi pickups from different Kopar Khairane sectors?",
    answer: "Doorstep pickup enquiries cover residential societies, Bonkode, Teen Tanki, Sector 14, Sector 19, and surrounding neighbourhoods.",
  },
  {
    question: "Working at Millennium Business Park or nearby IT companies?",
    answer: "Corporate transportation packages can accommodate employee commutes, executive transfers, client meetings, and scheduled business appointments.",
  },
  {
    question: "Which outstation destinations are accessible from Kopar Khairane?",
    answer: "Popular destinations include Pune, Shirdi, Nashik, Surat, Kolhapur, Lonavala, Mahabaleshwar, and Goa.",
  },
  {
    question: "Is private transportation available for Kopar Khairane railway station transfers?",
    answer: "Passengers can request railway station pickups and drops for residential addresses, commercial establishments, and nearby hotels.",
  },
  {
    question: "Would a full-day taxi rental suit multiple appointments in Navi Mumbai?",
    answer: "Hourly and full-day rental enquiries accommodate shopping, hospital visits, business meetings, and personal activities across Navi Mumbai.",
  },
  {
    question: "Which cars can families hire for weekend road trips?",
    answer: "Vehicle choices include Swift Dzire, Hyundai Aura, Ertiga, Kia Carens, and Innova Crysta, subject to availability.",
  },
  {
    question: "Are direct airport drops possible from Kopar Khairane?",
    answer: "Scheduled airport transfers can be requested for Mumbai International Airport and Navi Mumbai International Airport.",
  },
  {
    question: "Do regular commuters qualify for customised monthly taxi packages?",
    answer: "Monthly rental enquiries consider working days, travel routes, pickup schedules, passenger requirements, and preferred vehicle categories.",
  },
  {
    question: "How should customers obtain a Kopar Khairane cab rental quotation?",
    answer: "Contact Pune Taxi Service with your boarding location, destination, journey duration, and vehicle preference for suitable pricing.",
  },
];

const testimonials = [
  {
    id: 1,
    name: "Mr. Shreyas Tandel",
    feedback: "Regular client meetings near Mahape required flexible transportation. The customised sedan rental option matched my professional travel requirements.",
    rating: 5,
  },
  {
    id: 2,
    name: "Mrs. Rutuja Mokal",
    feedback: "A family pilgrimage from Kopar Khairane to Nashik was our priority. Pune Taxi Service explained convenient pickup arrangements and affordable rental options.",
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
  "name": "Cab Service in Kopar Khairane",
  "image": "https://www.dktourstravels.com/assets/images/cab-service-in-kopar-khairane.webp",
  "description": "Find convenient transportation for everyday travel with Cab Service in Kopar Khairane from DK Tours & Travels. Our affordable chauffeur-driven vehicle rental packages for corporate commuting and intercity journeys include Swift Dzire, Ertiga, Toyota Rumion, Kia Carens and Innova Crysta. Arrange doorstep pickups across Kopar Khairane, Ghansoli, Mahape and nearby residential areas. Enjoy comfortable airport transfers, business trips and outstation journeys to Pune, Nashik, Shirdi and Goa with flexible one-way and round-trip booking options.",
  "brand": {
    "@type": "Brand",
    "name": "DK Tours & Travels"
  },
  "aggregateRating": {
    "@type": "AggregateRating",
    "ratingValue": "4.8",
    "ratingCount": "18472"
  },
  "offers": {
    "@type": "Offer",
    "priceCurrency": "INR",
    "availability": "https://schema.org/InStock",
    "url": "https://www.dktourstravels.com/cab-service-in-kopar-khairane"
  }
};





  return (
    <div>



<Helmet>
  <title>Cab Service in Kopar Khairane | Affordable Chauffeur-Driven Vehicle Rental Packages for Corporate Commuting and Intercity Journeys | +91 7498222026</title>

  <meta
    name="description"
    content="Book Cab Service in Kopar Khairane with DK Tours & Travels for corporate commuting, airport transfers and affordable outstation car rentals. Call +91 7498222026."
  />

  <meta
    name="keywords"
    content="Cab Service in Kopar Khairane, Kopar Khairane Cab Booking, Taxi Service in Kopar Khairane, Kopar Khairane Taxi Booking Online, Kopar Khairane Outstation Cab, Kopar Khairane Airport Taxi, Kopar Khairane to Mumbai Airport Cab, Kopar Khairane Car Rental With Driver, Kopar Khairane One Way Cab"
  />

  <link
    rel="canonical"
    href="https://www.dktourstravels.com/cab-service-in-kopar-khairane"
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
              <img src='/images/keyword/121.jpg' alt='img' className='img-fluid' />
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

export default Cabserviceinkopar;