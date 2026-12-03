import BusRatesTable from './BusRatesTable';
import './smallkey.css';
import { Helmet } from 'react-helmet';
import FaqSection from './FAQKeyword';
import FleetHighway from './FleetHighway';
import ContactShowcase from './phoneToWhatsApp';
import TestimonialSectionKeyword from './TestimonialSectionKeyword';

function Cabserviceinairoli() {

const cardData = {
  keyword: "Cab Service in Airoli",

  headingDescription:
    "Make your daily commutes, business journeys, and outstation trips more convenient with Cab Service in Airoli from DK Tours & Travels. Designed for IT professionals, corporate employees, residential communities, and family travellers, our transportation packages offer flexible chauffeur-driven rental options. Choose Swift Dzire, Hyundai Aura, Ertiga, Kia Carens, or Innova Crysta according to your passenger requirements. Arrange convenient pickups from Airoli, Mindspace, Reliable Tech Park, Rabale MIDC, and nearby Navi Mumbai locations. Explore airport transfers, one-way journeys, round-trip holidays, corporate transportation, and customised outstation packages with transparent fare quotations and easy online cab booking assistance.",

  topPlaces: [
    {
      title: "Igatpuri",
      description:
        "Escape the busy urban atmosphere and enjoy Igatpuri's mist-covered mountains, picturesque valleys, and peaceful natural surroundings. Comfortable outstation cab packages suit family vacations, meditation retreats, corporate outings, photography excursions, and relaxing weekend getaways."
    },
    {
      title: "Panchgani",
      description:
        "Experience refreshing mountain landscapes, strawberry farms, and scenic viewpoints in Panchgani. Customised private cab transportation allows visitors to explore Table Land, Sydney Point, Parsi Point, and nearby Mahabaleshwar attractions according to their holiday preferences."
    },
    {
      title: "Nashik",
      description:
        "Discover Nashik's ancient temples, scenic vineyards, historical caves, and prominent industrial establishments. Dedicated intercity cab transportation supports religious pilgrimages, corporate appointments, family visits, vineyard excursions, and sightseeing journeys to Panchavati and surrounding destinations."
    },
    {
      title: "Dapoli",
      description:
        "Spend relaxing holidays amidst Dapoli's beautiful beaches, lush greenery, coastal villages, and peaceful Konkan landscapes. Flexible outstation cab packages suit family vacations, honeymoon couples, nature enthusiasts, and travellers exploring Murud, Karde, and Ladghar beaches."
    },
    {
      title: "Bhimashankar",
      description:
        "Embark on a spiritual journey to Bhimashankar Jyotirlinga Temple, surrounded by the beautiful forests of the Western Ghats. Dedicated pilgrimage transportation suits family devotees, senior citizens, religious groups, and visitors seeking peaceful devotional experiences."
    },
    {
      title: "Kolhapur",
      description:
        "Explore Kolhapur's traditional culture, historical monuments, authentic Maharashtrian cuisine, and revered Mahalaxmi Ambabai Temple. Private cab transportation supports family pilgrimages, business journeys, shopping excursions, and customised sightseeing trips to Jyotiba Temple and Panhala Fort."
    },
    {
      title: "Tarkarli",
      description:
        "Discover Tarkarli's picturesque coastline, clear coastal waters, traditional Malvani culture, and scenic beach resorts. Comfortable outstation transportation suits honeymoon journeys, family holidays, adventure enthusiasts, and travellers planning extended Konkan sightseeing and recreational activities."
    },
    {
      title: "Ujjain",
      description:
        "Visit the sacred Mahakaleshwar Jyotirlinga Temple and experience Ujjain's rich spiritual heritage. Customised long-distance cab packages support family pilgrimages, religious groups, senior citizens, and devotees planning additional visits to Omkareshwar and nearby attractions."
    },
    {
      title: "Pune",
      description:
        "Connect Airoli with Pune's major IT parks, industrial zones, educational institutions, and commercial districts through dedicated intercity transportation. Flexible cab packages suit corporate meetings, employee journeys, family visits, airport transfers, and scheduled business appointments."
    },
    {
      title: "Saputara",
      description:
        "Enjoy Gujarat's scenic hill station of Saputara, featuring picturesque lakes, landscaped gardens, mountain viewpoints, and refreshing natural surroundings. Personalised cab transportation suits family holidays, romantic getaways, group excursions, and relaxing weekend sightseeing experiences."
    }
  ],

  services: [
    {
      name: "Cab Service in Airoli",
      description:
        "DK Tours & Travels offers cab service in Airoli for everyday transportation, corporate meetings, airport transfers, and outstation journeys. Select suitable chauffeur-driven vehicles according to your passenger requirements, preferred departure schedule, destination, and travel budget."
    },
    {
      name: "Airoli Cab Booking",
      description:
        "Prepare for your upcoming journey with convenient Airoli cab booking assistance. Provide your residential or office pickup address, travel date, destination information, passenger count, and preferred vehicle category to receive a customised transportation quotation."
    },
    {
      name: "Taxi Service in Airoli",
      description:
        "Reach your preferred destination comfortably with dedicated taxi service in Airoli. Flexible transportation arrangements support shopping trips, hospital appointments, railway station connections, business meetings, family visits, and private journeys across Navi Mumbai and surrounding cities."
    },
    {
      name: "Best Cab Service in Airoli",
      description:
        "Choosing the best cab service in Airoli involves reviewing passenger comfort, vehicle condition, driver arrangements, booking convenience, and fare transparency. DK Tours & Travels assists passengers with suitable transportation options according to their individual travel requirements."
    },
    {
      name: "Airoli Taxi Booking Online",
      description:
        "Save time while planning your transportation through Airoli taxi booking online assistance. Share your pickup location, departure date, passenger requirements, destination address, and vehicle preferences to explore suitable airport transfer, local taxi, or outstation packages."
    },
    {
      name: "Affordable Taxi Service Airoli",
      description:
        "Keep your transportation expenses manageable with affordable taxi rental enquiries in Airoli. Compare economical sedan options, practical MPV rentals, journey distances, booking durations, package inclusions, and applicable additional charges before confirming your preferred travel arrangements."
    },
    {
      name: "24x7 Cab Service Airoli",
      description:
        "Whether travelling for an early morning flight, late-night business appointment, or overnight outstation journey, enquire about suitable Airoli cab arrangements. Advance reservations help coordinate vehicle availability, driver schedules, pickup timings, and comfortable destination transfers."
    },
    {
      name: "Airoli Outstation Cab Service",
      description:
        "Discover destinations beyond Navi Mumbai with Airoli outstation cab service from DK Tours & Travels. Customised rental packages support journeys to Pune, Goa, Nashik, Shirdi, Mahabaleshwar, and other popular destinations for holidays, pilgrimages, and business travel."
    },
    {
      name: "Airoli Airport Taxi Service",
      description:
        "Simplify your airport transportation with dedicated Airoli airport taxi arrangements for Mumbai International Airport and Navi Mumbai International Airport. Advance reservations help coordinate flight schedules, passenger seating, luggage capacity, preferred pickup locations, and suitable terminal transfers."
    },
    {
      name: "Airoli to Mumbai Airport Cab",
      description:
        "Travel directly from Airoli to Chhatrapati Shivaji Maharaj International Airport with private chauffeur-driven cab transportation. Suitable rental arrangements support domestic passengers, international visitors, corporate executives, and family travellers requiring comfortable airport drops according to flight schedules."
    },
    {
      name: "Airoli Car Rental with Driver",
      description:
        "Focus on your appointments or holiday experiences without the responsibility of driving through Airoli car rental with driver arrangements. Flexible vehicle packages support corporate meetings, family outings, local sightseeing, extended vacations, and personalised multi-day travel itineraries."
    },
    {
      name: "Airoli One Way Cab Service",
      description:
        "Reserve direct one-way cab transportation from Airoli when immediate return travel is unnecessary. Suitable rental packages accommodate airport drops, residential transfers, business appointments, educational journeys, extended holidays, and convenient intercity transportation to your preferred destination."
    },
    {
      name: "Airoli Round Trip Taxi",
      description:
        "Organise both your onward and return journeys with customised Airoli round-trip taxi packages. Flexible transportation arrangements support family vacations, corporate meetings, religious pilgrimages, sightseeing excursions, overnight accommodation stops, and coordinated return travel according to your itinerary."
    },
    {
      name: "Airoli Innova Cab Booking",
      description:
        "Experience spacious passenger seating with Toyota Innova and Innova Crysta cab booking arrangements in Airoli. These versatile MPVs suit corporate executives, family groups, senior citizens, airport passengers, and travellers requiring comfortable cabin space during long-distance journeys."
    },
    {
      name: "Airoli Ertiga Taxi Service",
      description:
        "Combine practical passenger seating with economical transportation through Maruti Suzuki Ertiga taxi rental options in Airoli. This versatile MPV suits small families, groups of friends, working professionals, airport transfers, and comfortable outstation journeys according to luggage requirements."
    },
    {
      name: "Airoli Swift Dzire Cab",
      description:
        "Choose Maruti Suzuki Swift Dzire for economical everyday transportation and comfortable intercity journeys from Airoli. This practical sedan suits individual passengers, couples, business professionals, and small families requiring airport transfers, corporate appointments, or private outstation transportation."
    },
    {
      name: "Airoli Corporate Cab Service",
      description:
        "Support business transportation requirements with Airoli corporate cab service from DK Tours & Travels. Customised rental enquiries suit companies around Mindspace Airoli, Reliable Tech Park, and Rabale MIDC for employee transfers, executive journeys, and scheduled business meetings."
    },
    {
      name: "Airoli Family Trip Taxi",
      description:
        "Create memorable holiday experiences with dedicated Airoli family trip taxi transportation. Flexible rental packages accommodate children, senior citizens, family luggage, planned meal breaks, religious visits, hill station excursions, beach vacations, and comfortable hotel or resort transfers."
    },
    {
      name: "Airoli Cab Fare and Charges",
      description:
        "Understand your transportation expenses by requesting detailed Airoli cab fare and charges quotations. Rental estimates depend on vehicle category, journey distance, pickup location, booking duration, highway tolls, parking expenses, driver allowances, and applicable additional charges."
    },
    {
      name: "Airoli Taxi Service Near Me",
      description:
        "Looking for convenient taxi service near Airoli? DK Tours & Travels assists passengers with transportation enquiries across residential societies, Airoli Railway Station, commercial establishments, IT parks, and surrounding Navi Mumbai neighbourhoods for local and outstation journeys."
    }
  ],

  tableData: [
    ["Cab Service in Airoli"],
    ["Airoli Cab Booking"],
    ["Taxi Service in Airoli"],
    ["Best Cab Service in Airoli"],
    ["Airoli Taxi Booking Online"],
    ["Affordable Taxi Service Airoli"],
    ["24x7 Cab Service Airoli"],
    ["Airoli Outstation Cab Service"],
    ["Airoli Airport Taxi Service"],
    ["Airoli to Mumbai Airport Cab"],
    ["Airoli Car Rental with Driver"],
    ["Airoli One Way Cab Service"],
    ["Airoli Round Trip Taxi"],
    ["Airoli Innova Cab Booking"],
    ["Airoli Ertiga Taxi Service"],
    ["Airoli Swift Dzire Cab"],
    ["Airoli Corporate Cab Service"],
    ["Airoli Family Trip Taxi"],
    ["Airoli Cab Fare and Charges"],
    ["Airoli Taxi Service Near Me"]
  ],

  whychoose: [
    {
      WhyChooseheading: "Comfortable And Affordable Cab Service In Airoli",
      WhyChoosedescription:
        "DK Tours & Travels helps passengers arrange comfortable transportation for personal journeys, professional appointments, airport connections, and extended holidays. Flexible rental packages suit corporate employees, individual travellers, family groups, senior citizens, and personalised outstation travel requirements."
    },
    {
      WhyChooseheading: "Convenient Doorstep Cab Pickup Across Airoli And Navi Mumbai",
      WhyChoosedescription:
        "Start your journey from Airoli residential societies, Sector 19, Sector 20, Diva Gaon, Rabale, or surrounding neighbourhoods. Advance booking arrangements help coordinate preferred pickup addresses, railway station connections, office transfers, departure schedules, and convenient destination drops."
    },
    {
      WhyChooseheading: "Multiple AC Sedan SUV Swift Dzire Ertiga Kia Carens And Innova Crysta Options",
      WhyChoosedescription:
        "Match your transportation requirements with suitable vehicle rental options according to passenger count, luggage capacity, journey duration, and comfort preferences. Explore economical Swift Dzire and Hyundai Aura sedans, versatile Ertiga and Kia Carens vehicles, and premium Innova Crysta."
    },
    {
      WhyChooseheading: "Transparent Airoli Cab Fare And Affordable Taxi Rental Charges",
      WhyChoosedescription:
        "Plan your transportation budget with clear rental quotations before confirming reservations. Review vehicle category, journey distance, booking duration, applicable kilometre rates, highway tolls, parking expenses, driver allowances, and package inclusions according to your preferred travel itinerary."
    },
    {
      WhyChooseheading: "Dedicated Airoli Corporate Cab Service For IT Parks And Industrial Companies",
      WhyChoosedescription:
        "Organise professional transportation for businesses around Mindspace Airoli, Reliable Tech Park, Gigaplex, and Rabale MIDC. Customised corporate rental enquiries support employee pickup and drop requirements, executive transfers, scheduled business meetings, industrial visits, and company outings."
    },
    {
      WhyChooseheading: "Flexible Airoli One Way Round Trip And Outstation Cab Packages",
      WhyChoosedescription:
        "Customise your journey according to your destination, travel duration, and return requirements. Explore direct one-way transfers, extended round-trip holidays, multi-day sightseeing packages, religious pilgrimages, and comfortable outstation transportation to Pune, Goa, Nashik, Shirdi, and other destinations."
    },
    {
      WhyChooseheading: "Convenient Mumbai Airport And Navi Mumbai Airport Taxi Service From Airoli",
      WhyChoosedescription:
        "Make airport connections convenient with dedicated private cab arrangements from Airoli to Mumbai International Airport or Navi Mumbai International Airport. Advance reservations help coordinate flight information, passenger seating, luggage requirements, suitable departure schedules, and designated terminal transfers."
    },
    {
      WhyChooseheading: "Easy Online Airoli Cab Booking And Advance Taxi Reservations",
      WhyChoosedescription:
        "Arrange your preferred local, corporate, or outstation transportation through online cab booking assistance with DK Tours & Travels. Share your pickup address, travel dates, passenger count, preferred vehicle, destination details, and return requirements to receive personalised quotations."
    }
  ]
};


const faqData = [
  {
    question: "Who can benefit from booking a Cab Service in Airoli?",
    answer: "Pune Taxi Service offers transportation options for IT professionals, local residents, corporate executives, tourists, and families travelling outstation.",
  },
  {
    question: "Have a scheduled meeting at Mindspace Airoli?",
    answer: "Dedicated business cab enquiries cover Mindspace, Gigaplex IT Park, Reliable Tech Park, and nearby commercial establishments.",
  },
  {
    question: "Are residential taxi pickups possible near Airoli railway station?",
    answer: "Pickup enquiries include Airoli sectors, Diva Village, Rabale, Digha, and residential societies surrounding the railway station.",
  },
  {
    question: "Where can passengers travel for a weekend getaway from Airoli?",
    answer: "Private outstation cabs are suitable for trips to Malshej Ghat, Bhandardara, Igatpuri, Karjat, Alibaug, and Panchgani.",
  },
  {
    question: "Does Airoli taxi rental accommodate intercity business travel?",
    answer: "Professionals can request dedicated transportation to Pune, Nashik, Surat, Ahmedabad, and other major commercial destinations.",
  },
  {
    question: "Which sedan models are suitable for economical Airoli cab bookings?",
    answer: "Swift Dzire, Hyundai Aura, and Hyundai Xcent are practical choices for individual passengers and small families.",
  },
  {
    question: "Leaving Airoli for an international flight?",
    answer: "Advance airport cab reservations can accommodate scheduled departures from Mumbai International Airport and Navi Mumbai International Airport.",
  },
  {
    question: "Could employees arrange recurring transportation between Airoli and Thane?",
    answer: "Regular commuting packages can be discussed according to office timings, pickup points, working days, and passenger requirements.",
  },
  {
    question: "Are additional stops permitted during an Airoli taxi journey?",
    answer: "Intermediate stops may be accommodated depending on the selected rental package, travel duration, and applicable extra charges.",
  },
  {
    question: "What determines the final quotation for Airoli cab hire?",
    answer: "Pune Taxi Service considers journey distance, vehicle preference, rental duration, toll expenses, and specific transportation requirements when preparing quotations.",
  },
];

const testimonials = [
  {
    id: 1,
    name: "Mr. Adwait Gupte",
    feedback: "Multiple client appointments around Airoli IT parks required dedicated transportation. The flexible sedan rental package suited my working schedule.",
    rating: 5,
  },
  {
    id: 2,
    name: "Mrs. Sampada Bhoir",
    feedback: "Bhandardara was our chosen destination for a peaceful family weekend. Pune Taxi Service explained convenient doorstep pickups and suitable vehicle options.",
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
  "description": "DK Tours & Travels offers comfortable Cab Service in Airoli for business professionals, families and individual travellers. Our dedicated car rental packages for IT park employees and long-distance business travel include Swift Dzire, Ertiga, Toyota Rumion, Kia Carens and Innova Crysta. Arrange convenient pickups from Mindspace Airoli, Reliable Tech Park and nearby residential areas. Choose professional drivers, airport transfers, corporate transportation and flexible one-way or round-trip journeys to Pune, Nashik, Goa and Shirdi.",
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
  <title>Cab Service in Airoli | Dedicated Car Rental Packages for IT Park Employees and Long-Distance Business Travel | +91 7498222026</title>

  <meta
    name="description"
    content="Book Cab Service in Airoli with DK Tours & Travels for IT park transportation, corporate car rentals, airport transfers and outstation trips. Call +91 7498222026."
  />

  <meta
    name="keywords"
    content="Cab Service in Airoli, Airoli Cab Booking, Taxi Service in Airoli, Best Cab Service in Airoli, Airoli Airport Taxi, Airoli Outstation Cab, Corporate Car Rental Airoli, Airoli IT Park Cab Service"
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
              <img src='/images/keyword/122.jpg' alt='img' className='img-fluid' />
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

export default Cabserviceinairoli;