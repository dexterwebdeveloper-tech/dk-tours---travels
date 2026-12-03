import BusRatesTable from './BusRatesTable';
import './smallkey.css';
import { Helmet } from 'react-helmet';
import FaqSection from './FAQKeyword';
import FleetHighway from './FleetHighway';
import ContactShowcase from './phoneToWhatsApp';
import TestimonialSectionKeyword from './TestimonialSectionKeyword';

function Navimumbaitaxiservice() {



const cardData = {
  keyword: "Navi Mumbai Taxi Service",

  headingDescription:
    "DK Tours & Travels offers convenient Navi Mumbai Taxi Service for local transportation, airport transfers, corporate journeys, family vacations, and outstation trips. Arrange comfortable doorstep pickups from Vashi, Nerul, Belapur, Kharghar, Panvel, Airoli, and surrounding locations according to your travel schedule. Choose economical Swift Dzire and Hyundai Aura sedans, spacious Ertiga and Kia Carens vehicles, or premium Toyota Innova Crysta rental options. Whether planning a business appointment, religious pilgrimage, weekend getaway, or long-distance journey, explore flexible one-way and round-trip taxi packages. Transparent fare quotations, advance reservations, and convenient online taxi booking assistance simplify your transportation experience.",

  topPlaces: [
    {
      title: "Mahabaleshwar",
      description:
        "Enjoy refreshing mountain landscapes, beautiful strawberry farms, peaceful lakes, and scenic viewpoints with comfortable taxi transportation from Navi Mumbai. Personalised holiday itineraries accommodate Venna Lake, Arthur's Seat, Mapro Garden, Panchgani, and nearby Pratapgad Fort sightseeing."
    },
    {
      title: "Shirdi",
      description:
        "Plan a peaceful Sai Baba Darshan journey with dedicated Navi Mumbai to Shirdi taxi transportation. Flexible pilgrimage packages accommodate Shri Sai Baba Samadhi Mandir, Dwarkamai, Gurusthan, Sai Baba Chavadi, and optional Shani Shingnapur temple visits."
    },
    {
      title: "Igatpuri",
      description:
        "Experience Igatpuri's magnificent mountain ranges, scenic waterfalls, peaceful resorts, and refreshing countryside surroundings. Comfortable taxi rental arrangements accommodate weekend getaways, family picnics, romantic holidays, meditation retreats, and nature sightseeing excursions during favourable seasonal conditions."
    },
    {
      title: "Alibaug",
      description:
        "Discover beautiful beaches, historical coastal forts, coconut plantations, and relaxing seaside resorts in Alibaug. Personalised taxi transportation accommodates family vacations, corporate outings, beach holidays, and sightseeing at Nagaon Beach, Kihim Beach, and Kolaba Fort."
    },
    {
      title: "Bhimashankar",
      description:
        "Seek divine blessings at the sacred Bhimashankar Jyotirlinga Temple, surrounded by the beautiful Sahyadri mountains. Suitable taxi rental arrangements accommodate family devotees, senior citizens, and religious travellers planning peaceful pilgrimage journeys from Navi Mumbai."
    },
    {
      title: "Ganpatipule",
      description:
        "Experience the spiritual significance and coastal beauty of Ganpatipule with comfortable outstation taxi transportation. Flexible sightseeing itineraries accommodate the sacred Ganpatipule Temple, beautiful beaches, Prachin Konkan Museum, scenic coastal roads, and nearby Ratnagiri attractions."
    },
    {
      title: "Pune",
      description:
        "Connect Navi Mumbai with Pune's prominent IT parks, educational institutions, industrial establishments, and historical attractions. Personalised taxi transportation accommodates corporate appointments, family visits, airport transfers, and convenient destination drops across Pune and Pimpri Chinchwad."
    },
    {
      title: "Trimbakeshwar",
      description:
        "Visit the sacred Trimbakeshwar Jyotirlinga Temple near Nashik with comfortable chauffeur-driven taxi transportation. Personalised religious tour packages accommodate family devotees, senior citizens, spiritual travellers, and optional sightseeing at Panchavati, Ramkund, and other nearby pilgrimage destinations."
    },
    {
      title: "Goa",
      description:
        "Plan a memorable coastal vacation to Goa with flexible long-distance taxi rental arrangements from Navi Mumbai. Explore beautiful beaches, historical churches, coastal forts, popular resorts, and scenic Konkan landscapes through personalised multi-day sightseeing itineraries."
    },
    {
      title: "Statue of Unity",
      description:
        "Discover the magnificent Statue of Unity in Gujarat with comfortable interstate taxi transportation from Navi Mumbai. Suitable travel packages accommodate family holidays, educational excursions, corporate outings, and sightseeing at the Valley of Flowers and surrounding attractions."
    }
  ],

  services: [
    {
      name: "Navi Mumbai Taxi Service",
      description:
        "DK Tours & Travels provides Navi Mumbai taxi service for local journeys, airport transportation, corporate appointments, and outstation travel. Choose suitable chauffeur-driven vehicles according to passenger count, luggage requirements, destination distance, travel schedule, and preferred transportation budget."
    },
    {
      name: "Cab Service in Navi Mumbai",
      description:
        "Arrange convenient cab transportation across Navi Mumbai's residential neighbourhoods, commercial establishments, technology parks, and surrounding destinations. Flexible rental packages accommodate family passengers, corporate executives, students, senior citizens, and tourists requiring comfortable local or outstation journeys."
    },
    {
      name: "Navi Mumbai Taxi Service",
      description:
        "Simplify your everyday transportation and long-distance travel plans with dedicated taxi arrangements across Navi Mumbai. Personalised booking assistance accommodates doorstep pickups, business meetings, railway station transfers, airport connections, family outings, and scheduled intercity transportation."
    },
    {
      name: "Taxi Service in Navi Mumbai",
      description:
        "Choose comfortable taxi transportation in Navi Mumbai for personal, professional, and recreational travel requirements. Explore economical sedans, spacious family vehicles, premium MPVs, and suitable group transportation options according to passenger preferences and confirmed vehicle availability."
    },
    {
      name: "Navi Mumbai Taxi",
      description:
        "Travel conveniently across Navi Mumbai and surrounding destinations with personalised chauffeur-driven taxi rental arrangements. Suitable transportation packages accommodate shopping trips, family celebrations, hotel transfers, corporate meetings, airport pickups, and extended outstation journeys according to your itinerary."
    },
    {
      name: "Taxi in Navi Mumbai",
      description:
        "Find suitable taxi transportation in Navi Mumbai for comfortable local and intercity journeys. DK Tours & Travels assists passengers with vehicle selection, advance pickup coordination, destination planning, and personalised rental quotations according to individual travel requirements."
    },
    {
      name: "Navi Mumbai Cab Service",
      description:
        "Experience convenient Navi Mumbai cab service for business transportation, religious pilgrimages, weekend holidays, and family vacations. Flexible rental arrangements accommodate one-way destination drops, round-trip journeys, airport transfers, and customised sightseeing packages across popular outstation destinations."
    },
    {
      name: "Vashi Taxi Service",
      description:
        "Arrange comfortable taxi transportation from Vashi's residential societies, commercial markets, corporate offices, and railway station. Personalised rental packages accommodate local business appointments, airport transfers, family outings, and long-distance journeys to Pune, Nashik, Shirdi, and other destinations."
    },
    {
      name: "Nerul Taxi Service",
      description:
        "Connect Nerul's residential neighbourhoods, educational institutions, railway station, and commercial establishments with convenient taxi transportation. Advance booking arrangements accommodate family passengers, students, corporate professionals, airport travellers, and tourists planning comfortable local or outstation journeys."
    },
    {
      name: "Belapur Taxi Service",
      description:
        "Simplify transportation from CBD Belapur's government offices, business establishments, hotels, and residential complexes with dedicated taxi rental arrangements. Suitable packages accommodate executive transfers, corporate meetings, family journeys, airport pickups, and scheduled outstation transportation."
    },
    {
      name: "Kharghar Taxi Service",
      description:
        "Arrange convenient taxi pickups from Kharghar's residential societies, educational institutions, business locations, and railway station. Flexible transportation packages accommodate students, family travellers, corporate executives, senior citizens, and passengers requiring comfortable airport or outstation transfers."
    },
    {
      name: "Panvel Taxi Service",
      description:
        "Travel conveniently from Panvel to prominent destinations across Maharashtra and neighbouring states with personalised taxi rental arrangements. Suitable packages accommodate railway station pickups, airport transfers, family vacations, corporate appointments, religious pilgrimages, and comfortable long-distance transportation."
    },
    {
      name: "Navi Mumbai Taxi Service",
      description:
        "Discover flexible taxi rental packages for weekend getaways, religious tours, corporate outings, and family holidays from Navi Mumbai. Choose suitable transportation for popular destinations including Mahabaleshwar, Lonavala, Shirdi, Alibaug, Bhimashankar, Nashik, and Goa."
    },
    {
      name: "Taxi Service in Navi Mumbai",
      description:
        "Organise your upcoming journey with personalised taxi service arrangements from DK Tours & Travels. Convenient advance reservations help coordinate passenger requirements, preferred vehicle categories, doorstep pickup schedules, destination information, and suitable transportation quotations before departure."
    },
    {
      name: "Taxi in Navi Mumbai",
      description:
        "Passengers seeking comfortable private transportation can explore suitable taxi rental options across Navi Mumbai. Flexible arrangements accommodate residential pickups, corporate office transfers, family celebrations, airport connections, railway station drops, and personalised long-distance travel itineraries."
    },
    {
      name: "Navi Mumbai Cab Service",
      description:
        "Choose chauffeur-driven cab transportation for convenient journeys from Navi Mumbai to popular hill stations, pilgrimage destinations, coastal towns, and industrial cities. Personalised rental packages accommodate individual travellers, couples, family passengers, corporate groups, and senior citizens."
    },
    {
      name: "Online Taxi Booking Navi Mumbai",
      description:
        "Organise your upcoming transportation through convenient online taxi booking assistance in Navi Mumbai. Submit your travel date, pickup address, destination details, passenger count, and preferred vehicle category to receive personalised rental quotations from DK Tours & Travels."
    },
    {
      name: "Book Taxi Service in Navi Mumbai",
      description:
        "Reserve suitable taxi transportation in Navi Mumbai before your planned journey. Advance booking assistance helps coordinate vehicle availability, pickup schedules, passenger seating, luggage requirements, destination preferences, and applicable rental charges for local or outstation transportation."
    },
    {
      name: "Best Taxi Service in Navi Mumbai",
      description:
        "Selecting the best taxi service in Navi Mumbai involves reviewing vehicle condition, passenger comfort, driver arrangements, pickup coordination, and fare transparency. DK Tours & Travels provides personalised booking assistance according to individual transportation requirements and travel preferences."
    },
    {
      name: "Cheapest Taxi Service in Navi Mumbai",
      description:
        "Manage your transportation expenses by comparing economical taxi rental quotations across Navi Mumbai. Explore Swift Dzire, Hyundai Aura, and other suitable sedan options according to passenger count, journey distance, travel duration, luggage requirements, and applicable rental charges."
    },
    {
      name: "24x7 Taxi Service in Navi Mumbai",
      description:
        "Passengers requiring transportation during different travel hours can submit advance taxi booking enquiries in Navi Mumbai. Confirm suitable vehicle and driver availability for early morning departures, late-night airport arrivals, daytime appointments, and extended outstation road journeys."
    },
    {
      name: "Navi Mumbai Airport Taxi Service",
      description:
        "Arrange comfortable airport transportation to and from Navi Mumbai International Airport with personalised taxi rental packages. Advance reservations accommodate flight arrival schedules, departure requirements, passenger seating, luggage capacity, designated pickup locations, and convenient onward destination transfers."
    },
    {
      name: "Airport Taxi Navi Mumbai",
      description:
        "Simplify your flight connections with dedicated airport taxi transportation across Navi Mumbai. Suitable rental arrangements accommodate residential pickups, corporate office transfers, hotel connections, international passenger arrivals, and onward journeys to Pune, Nashik, Shirdi, and surrounding destinations."
    },
    {
      name: "Innova Crysta Navi Mumbai Taxi Service",
      description:
        "Experience premium cabin comfort and spacious passenger seating with Toyota Innova Crysta rental enquiries in Navi Mumbai. Suitable transportation arrangements accommodate corporate executives, family travellers, international visitors, senior citizens, and passengers planning comfortable long-distance outstation journeys."
    },
    {
      name: "Innova Cab Navi Mumbai Taxi Service",
      description:
        "Choose Toyota Innova for comfortable family transportation, corporate journeys, airport transfers, and religious pilgrimages from Navi Mumbai. Its spacious cabin and versatile seating configuration make this MPV suitable for extended sightseeing trips and personalised outstation itineraries."
    },
    {
      name: "Ertiga Cab Navi Mumbai Taxi Service",
      description:
        "Balance passenger comfort and transportation expenses with Maruti Suzuki Ertiga taxi rental arrangements in Navi Mumbai. This versatile MPV is suitable for small family groups, corporate travellers, airport passengers, and tourists planning economical long-distance journeys."
    },
    {
      name: "Swift Dzire Cab Navi Mumbai Taxi Service",
      description:
        "Maruti Suzuki Swift Dzire offers an economical sedan option for convenient taxi transportation across Navi Mumbai. Its practical configuration suits individual travellers, couples, business professionals, and small families requiring comfortable airport transfers, local journeys, or outstation trips."
    },
    {
      name: "Kia Carens Cab Navi Mumbai Taxi Service",
      description:
        "Enjoy modern cabin comfort and versatile passenger seating with Kia Carens taxi rental enquiries in Navi Mumbai. Suitable transportation arrangements accommodate family holidays, corporate outings, airport transfers, senior citizen journeys, and extended sightseeing trips across Maharashtra."
    },
    {
      name: "Sedan Cab Navi Mumbai Taxi Service",
      description:
        "Explore economical sedan taxi rental arrangements for local and outstation transportation from Navi Mumbai. Swift Dzire, Hyundai Aura, Toyota Etios, and Honda Amaze booking enquiries accommodate individual passengers, couples, corporate professionals, and small families according to travel requirements."
    },
    {
      name: "SUV Cab Navi Mumbai Taxi Service",
      description:
        "Passengers requiring additional cabin space can explore suitable SUV and MPV taxi rental options in Navi Mumbai. Flexible transportation arrangements accommodate family groups, corporate travellers, religious devotees, and passengers carrying additional luggage during extended outstation journeys."
    },
    {
      name: "Hyundai Aura Cab Navi Mumbai Taxi Service",
      description:
        "Choose Hyundai Aura for practical and budget-conscious taxi transportation across Navi Mumbai and surrounding destinations. This comfortable sedan is suitable for individual passengers, business professionals, couples, and small families planning airport transfers, local journeys, and outstation trips."
    }
  ],

  tableData: [
    ["Navi Mumbai Taxi Service"],
    ["Cab Service in Navi Mumbai"],
    ["Navi Mumbai Taxi Service"],
    ["Taxi Service in Navi Mumbai"],
    ["Navi Mumbai Taxi"],
    ["Taxi in Navi Mumbai"],
    ["Navi Mumbai Cab Service"],
    ["Vashi Taxi Service"],
    ["Nerul Taxi Service"],
    ["Belapur Taxi Service"],
    ["Kharghar Taxi Service"],
    ["Panvel Taxi Service"],
    ["Navi Mumbai Taxi Service"],
    ["Taxi Service in Navi Mumbai"],
    ["Taxi in Navi Mumbai"],
    ["Navi Mumbai Cab Service"],
    ["Online Taxi Booking Navi Mumbai"],
    ["Book Taxi Service in Navi Mumbai"],
    ["Best Taxi Service in Navi Mumbai"],
    ["Cheapest Taxi Service in Navi Mumbai"],
    ["24x7 Taxi Service in Navi Mumbai"],
    ["Navi Mumbai Airport Taxi Service"],
    ["Airport Taxi Navi Mumbai"],
    ["Innova Crysta Navi Mumbai Taxi Service"],
    ["Innova Cab Navi Mumbai Taxi Service"],
    ["Ertiga Cab Navi Mumbai Taxi Service"],
    ["Swift Dzire Cab Navi Mumbai Taxi Service"],
    ["Kia Carens Cab Navi Mumbai Taxi Service"],
    ["Sedan Cab Navi Mumbai Taxi Service"],
    ["SUV Cab Navi Mumbai Taxi Service"],
    ["Hyundai Aura Cab Navi Mumbai Taxi Service"]
  ],

  whychoose: [
    {
      WhyChooseheading: "Comfortable And Affordable Navi Mumbai Taxi Service",
      WhyChoosedescription:
        "DK Tours & Travels helps passengers organise comfortable transportation according to their personal and professional requirements. Flexible taxi rental packages accommodate local journeys, airport transfers, corporate appointments, family vacations, religious pilgrimages, and extended outstation road trips."
    },
    {
      WhyChooseheading: "Convenient Doorstep Taxi Pickup Across Vashi Nerul Belapur Kharghar And Panvel",
      WhyChoosedescription:
        "Arrange convenient doorstep transportation from residential societies, corporate offices, hotels, and accessible commercial locations across Navi Mumbai. Advance booking assistance accommodates passengers travelling from Vashi, Nerul, Belapur, Kharghar, Panvel, Airoli, Ghansoli, and surrounding neighbourhoods."
    },
    {
      WhyChooseheading: "Multiple Sedan SUV Ertiga Kia Carens Innova And Innova Crysta Rental Options",
      WhyChoosedescription:
        "Select suitable taxi transportation according to your passenger count, luggage requirements, and comfort preferences. Explore economical Swift Dzire and Hyundai Aura sedans, spacious Ertiga and Kia Carens vehicles, and premium Toyota Innova Crysta rental options."
    },
    {
      WhyChooseheading: "Transparent Navi Mumbai Taxi Fare And Affordable Cab Rental Charges",
      WhyChoosedescription:
        "Manage your transportation budget with detailed fare quotations before confirming reservations. Compare vehicle categories, journey distance, booking duration, highway tolls, parking expenses, sightseeing requirements, and applicable driver allowances to understand the expected cost of your journey."
    },
    {
      WhyChooseheading: "Flexible Local One Way And Round Trip Outstation Taxi Packages",
      WhyChoosedescription:
        "Choose taxi rental arrangements that complement your personal travel schedule and destination requirements. Explore local transportation, direct one-way drops, complete round-trip packages, extended outstation vacations, religious sightseeing itineraries, and coordinated return journeys according to agreed conditions."
    },
    {
      WhyChooseheading: "Convenient Navi Mumbai Airport Taxi Pickup And Drop Service",
      WhyChoosedescription:
        "Simplify airport transportation with advance taxi reservations to and from Navi Mumbai International Airport. Personalised booking assistance accommodates flight schedules, designated pickup locations, passenger requirements, luggage capacity, corporate hotel transfers, and comfortable onward outstation journeys."
    },
    {
      WhyChooseheading: "Dedicated Taxi Service For Corporate Travel Family Holidays And Religious Tours",
      WhyChoosedescription:
        "Organise professional commitments, family celebrations, and spiritual journeys with suitable chauffeur-driven transportation. Personalised rental arrangements accommodate corporate executives, business delegates, family devotees, senior citizens, weekend travellers, and tourists exploring Maharashtra and neighbouring interstate destinations."
    },
    {
      WhyChooseheading: "Easy Online Taxi Booking Navi Mumbai And 24x7 Travel Enquiries",
      WhyChoosedescription:
        "Prepare for your upcoming journey through convenient online booking assistance with DK Tours & Travels. Share your travel date, pickup address, destination details, passenger count, preferred vehicle, and departure schedule to confirm suitable transportation availability."
    }
  ]
};



const faqData = [
  {
    question: "What makes Navi Mumbai Taxi Service suitable for everyday and outstation travel?",
    answer: "Pune Taxi Service offers personalised taxi rental options for residential transfers, business appointments, airport journeys, and weekend vacations.",
  },
  {
    question: "Which neighbourhoods are covered for taxi pickups in Navi Mumbai?",
    answer: "Doorstep pickup enquiries cover Vashi, Sanpada, Nerul, Seawoods, Kharghar, Koparkhairane, Ghansoli, Airoli, and Panvel.",
  },
  {
    question: "Working at a technology park or industrial estate in Navi Mumbai?",
    answer: "Corporate transportation enquiries accommodate business visits to Millennium Business Park, Reliance Corporate Park, Mahape MIDC, and Taloja MIDC.",
  },
  {
    question: "Where can passengers travel outside Navi Mumbai by taxi?",
    answer: "Popular outstation destinations include Pune, Nashik, Shirdi, Malshej Ghat, Alibaug, Kolhapur, Surat, and Ganpatipule.",
  },
  {
    question: "Is a private taxi suitable for shopping and local sightseeing?",
    answer: "Customised local rental packages may include shopping malls, Central Park Kharghar, Pandavkada surroundings, and other accessible recreational destinations.",
  },
  {
    question: "What vehicle choices are available for Navi Mumbai taxi booking?",
    answer: "Customers can enquire about Swift Dzire, Hyundai Aura, Toyota Etios, Ertiga, Kia Carens, and Innova Crysta rentals.",
  },
  {
    question: "Does Navi Mumbai taxi hire accommodate railway station transfers?",
    answer: "Scheduled transportation enquiries cover Panvel Railway Station, Vashi Railway Station, Nerul, Belapur, and other railway terminals.",
  },
  {
    question: "Are full-day taxi rentals possible for multiple business appointments?",
    answer: "Dedicated full-day rental packages can accommodate multiple destination stops, scheduled meetings, waiting requirements, and return transportation.",
  },
  {
    question: "How much should passengers budget for Navi Mumbai taxi rental?",
    answer: "Estimated fares depend on vehicle selection, journey kilometres, rental hours, waiting duration, and applicable additional expenses.",
  },
  {
    question: "Can customers arrange Navi Mumbai taxi reservations in advance?",
    answer: "Share your travel schedule, boarding address, destination, and preferred vehicle with Pune Taxi Service to confirm booking availability.",
  },
];

const testimonials = [
  {
    id: 1,
    name: "Mr. Tushar Mankame",
    feedback: "Multiple client appointments around Mahape and Airoli required dedicated transportation. The full-day taxi rental option suited my professional schedule.",
    rating: 5,
  },
  {
    id: 2,
    name: "Mrs. Shraddha Koli",
    feedback: "A family weekend in Alibaug needed comfortable transportation. Pune Taxi Service explained spacious vehicle options and customised return packages.",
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
  "name": "Navi Mumbai Taxi Service",
  "image": "https://www.dktourstravels.com/assets/images/navi-mumbai-taxi-service.webp",
  "description": "Get convenient transportation across Vashi, Nerul, Belapur, Kharghar and Panvel with Navi Mumbai Taxi Service from DK Tours & Travels. Our professional chauffeur-driven car hire for daily travel and outstation journeys features Swift Dzire, Ertiga, Toyota Rumion, Kia Carens and Innova Crysta. Whether travelling for corporate meetings, airport transfers, family vacations or local sightseeing, enjoy comfortable vehicles, flexible booking options, doorstep pickups and economical one-way or round-trip cab packages.",
  "brand": {
    "@type": "Brand",
    "name": "DK Tours & Travels"
  },
  "aggregateRating": {
    "@type": "AggregateRating",
    "ratingValue": "4.8",
    "ratingCount": "20863"
  },
  "offers": {
    "@type": "Offer",
    "priceCurrency": "INR",
    "availability": "https://schema.org/InStock",
    "url": "https://www.dktourstravels.com/navi-mumbai-taxi-service"
  }
};









  return (
    <div>

<Helmet>
  <title>Navi Mumbai Taxi Service | Professional Chauffeur Driven Car Hire for Daily Travel and Outstation Journeys | +91 7498222026</title>

  <meta
    name="description"
    content="Choose Navi Mumbai Taxi Service from DK Tours & Travels for professional chauffeur-driven car hire, airport transfers and outstation travel. Call +91 7498222026."
  />

  <meta
    name="keywords"
    content="Navi Mumbai Taxi Service, Cab Service in Navi Mumbai, Taxi Service in Navi Mumbai, Online Taxi Booking Navi Mumbai, Vashi Taxi Service, Nerul Taxi Service, Kharghar Taxi Service, Panvel Taxi Service, Navi Mumbai Airport Taxi Service, Best Taxi Service in Navi Mumbai"
  />

  <link
    rel="canonical"
    href="https://www.dktourstravels.com/navi-mumbai-taxi-service"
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
              <img src='/images/keyword/93.jpg' alt='img' className='img-fluid' />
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

export default Navimumbaitaxiservice;