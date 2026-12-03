import BusRatesTable from './BusRatesTable';
import './smallkey.css';
import { Helmet } from 'react-helmet';
import FaqSection from './FAQKeyword';
import FleetHighway from './FleetHighway';
import ContactShowcase from './phoneToWhatsApp';
import TestimonialSectionKeyword from './TestimonialSectionKeyword';

function Cabserviceinthane() {




const cardData = {
  keyword: "Cab Service in Thane",

  headingDescription:
    "Looking for comfortable transportation for your daily commute, airport transfer, or upcoming outstation holiday? DK Tours & Travels provides Cab Service in Thane with flexible travel arrangements for individuals, families, corporate employees, and tourists. Explore Swift Dzire, Hyundai Aura, Ertiga, Kia Carens, and Innova Crysta rentals for local journeys, one-way drops, round-trip holidays, and business appointments. Arrange convenient pickups across Ghodbunder Road, Majiwada, Manpada, Wagle Estate, Kalwa, and surrounding Thane locations. Our customised transportation packages focus on passenger comfort, transparent taxi fare quotations, flexible departure schedules, and convenient online cab booking enquiries.",

  topPlaces: [
    {
      title: "Bhimashankar",
      description:
        "Embark on a peaceful spiritual journey to Bhimashankar Jyotirlinga Temple surrounded by the scenic Sahyadri mountains. DK Tours & Travels accommodates personalised cab rentals from Thane for family devotees, senior citizens, religious groups, and customised pilgrimage transportation."
    },
    {
      title: "Igatpuri",
      description:
        "Enjoy refreshing mountain landscapes, peaceful resorts, beautiful valleys, and seasonal waterfalls in Igatpuri. Comfortable private cab arrangements accommodate weekend getaways, family vacations, romantic excursions, photography trips, and convenient round-trip transportation from Thane."
    },
    {
      title: "Malshej Ghat",
      description:
        "Discover spectacular mountain views, lush greenery, scenic waterfalls, and refreshing natural surroundings at Malshej Ghat. Customised outstation cab packages accommodate nature enthusiasts, family picnics, weekend excursions, and personalised sightseeing journeys according to seasonal road conditions."
    },
    {
      title: "Shirdi",
      description:
        "Seek blessings at the renowned Shri Sai Baba Samadhi Mandir with comfortable Thane to Shirdi cab transportation. Personalised rental arrangements accommodate family pilgrims, senior citizens, religious ceremonies, nearby spiritual destinations, and convenient return travel schedules."
    },
    {
      title: "Pune",
      description:
        "Connect Thane with Pune's prominent technology parks, industrial establishments, educational institutions, and residential destinations through dedicated cab rentals. Flexible transportation packages accommodate business meetings, family visits, airport connections, and convenient one-way or round-trip journeys."
    },
    {
      title: "Dapoli",
      description:
        "Experience Dapoli's peaceful beaches, traditional Konkani villages, scenic coastal landscapes, and relaxing resort surroundings. Personalised chauffeur-driven cab rentals accommodate family holidays, romantic getaways, native place visits, and extended Konkan sightseeing packages from Thane."
    },
    {
      title: "Nashik",
      description:
        "Explore Nashik's sacred temples, beautiful vineyards, cultural attractions, and prominent commercial destinations with comfortable private taxi transportation. Customised cab packages accommodate Trimbakeshwar pilgrimages, Panchavati sightseeing, corporate appointments, family journeys, and flexible return arrangements."
    },
    {
      title: "Daman",
      description:
        "Spend enjoyable moments exploring Daman's beautiful beaches, historical forts, coastal attractions, and peaceful holiday resorts. DK Tours & Travels accommodates personalised interstate cab rental enquiries for family vacations, weekend excursions, business visits, and customised sightseeing transportation."
    },
    {
      title: "Ganpatipule",
      description:
        "Discover Ganpatipule's sacred Ganpati Temple, beautiful coastline, peaceful beaches, and refreshing Konkan surroundings. Comfortable outstation cab rentals accommodate religious devotees, family holidays, senior citizens, resort transfers, and extended coastal sightseeing journeys from Thane."
    },
    {
      title: "Mahabaleshwar",
      description:
        "Escape everyday city routines with a refreshing holiday amidst Mahabaleshwar's scenic valleys, strawberry farms, mountain viewpoints, and peaceful resorts. Customised private cab packages accommodate family vacations, honeymoon journeys, Panchgani sightseeing, and convenient return transportation."
    }
  ],

  services: [
    {
      name: "Cab Service in Thane",
      description:
        "DK Tours & Travels offers personalised cab services in Thane for local transportation, airport transfers, corporate appointments, and outstation holidays. Choose suitable chauffeur-driven vehicles with convenient doorstep pickups, flexible travel schedules, and customised transportation quotations."
    },
    {
      name: "Thane Cab Service",
      description:
        "Make everyday transportation convenient with dedicated Thane cab rental arrangements. Comfortable private vehicles accommodate residential transfers, shopping excursions, medical appointments, family outings, professional commitments, and extended journeys across Mumbai, Navi Mumbai, and neighbouring destinations."
    },
    {
      name: "Taxi Service in Thane",
      description:
        "Travel comfortably across Thane's residential neighbourhoods, commercial districts, and surrounding locations with personalised taxi services. Flexible chauffeur-driven arrangements accommodate individual passengers, corporate professionals, family groups, senior citizens, and tourists requiring convenient local or outstation transportation."
    },
    {
      name: "Thane Taxi Booking",
      description:
        "Organise your upcoming journey through convenient Thane taxi booking enquiries with DK Tours & Travels. Share your pickup address, destination details, travel date, passenger count, and preferred vehicle category to receive personalised rental quotations."
    },
    {
      name: "Thane Cab Booking Online",
      description:
        "Simplify your transportation planning through convenient online cab booking enquiries in Thane. Submit your journey details, preferred departure schedule, passenger requirements, and vehicle preferences for customised local, airport, corporate, or outstation transportation arrangements."
    },
    {
      name: "Best Cab Service in Thane",
      description:
        "When choosing the best cab service in Thane, consider passenger comfort, vehicle suitability, rental transparency, booking convenience, and confirmed pickup arrangements. DK Tours & Travels accommodates personalised transportation enquiries for diverse personal and professional travel requirements."
    },
    {
      name: "Affordable Taxi Service Thane",
      description:
        "Manage your transportation expenses with affordable taxi rental enquiries across Thane. Compare economical sedan rentals, spacious family vehicles, direct one-way transfers, and customised round-trip packages according to journey distance, passenger requirements, and preferred travel budgets."
    },
    {
      name: "Cheap Cab Service in Thane",
      description:
        "Budget-conscious travellers can explore economical cab rental quotations for journeys from Thane. Compare Swift Dzire and Hyundai Aura options according to travel distance, rental duration, applicable kilometre charges, passenger requirements, and confirmed vehicle availability."
    },
    {
      name: "24x7 Cab Service Thane",
      description:
        "Passengers requiring early morning departures, late-night airport transfers, or overnight outstation journeys can enquire about round-the-clock cab availability in Thane. Confirm suitable vehicles, driver arrangements, pickup schedules, and applicable rental conditions before travelling."
    },
    {
      name: "24 Hour Taxi Service Thane",
      description:
        "Flexible transportation enquiries accommodate passengers travelling outside regular business hours in Thane. Discuss early morning railway station pickups, late-night flight arrivals, rotational office shifts, and overnight outstation journeys according to confirmed driver and vehicle availability."
    },
    {
      name: "Local Cab Service Thane",
      description:
        "Navigate Thane conveniently with customised local cab rental arrangements covering residential societies, shopping centres, hospitals, educational institutions, and commercial establishments. Personalised chauffeur-driven transportation accommodates multiple destination stops, hourly rental enquiries, and flexible full-day city journeys."
    },
    {
      name: "Outstation Cab Service Thane",
      description:
        "Explore exciting destinations beyond Thane with customised outstation cab rentals from DK Tours & Travels. Comfortable private vehicles accommodate family holidays, spiritual pilgrimages, business appointments, weekend excursions, and extended interstate journeys across Maharashtra and neighbouring states."
    },
    {
      name: "One Way Cab Service Thane",
      description:
        "Reach your preferred destination directly with dedicated one-way cab transportation from Thane. Flexible rental arrangements accommodate airport drops, family visits, business appointments, residential relocations, and extended destination stays without requiring passengers to reserve return transportation."
    },
    {
      name: "Round Trip Taxi Service Thane",
      description:
        "Coordinate complete onward and return journeys with personalised round-trip taxi rentals from Thane. Customised transportation packages accommodate family vacations, religious pilgrimages, corporate visits, intermediate sightseeing stops, and convenient return schedules according to your travel itinerary."
    },
    {
      name: "Airport Cab Service Thane",
      description:
        "Make domestic and international flight connections convenient with dedicated airport cab arrangements from Thane. Suitable chauffeur-driven vehicles accommodate Mumbai Airport and Navi Mumbai Airport transfers, passenger luggage requirements, flexible departure schedules, and personalised destination transportation."
    },
    {
      name: "Thane Airport Pickup Taxi",
      description:
        "Continue your onward journey comfortably after arriving at the airport with personalised taxi transportation to Thane. Coordinate confirmed flight arrival schedules, terminal pickup arrangements, passenger luggage requirements, hotel transfers, residential drops, and convenient corporate destination transportation."
    },
    {
      name: "Thane to Mumbai Airport Cab",
      description:
        "Arrange convenient transportation from Thane to Chhatrapati Shivaji Maharaj International Airport with dedicated private cab rentals. Personalised pickups accommodate Ghodbunder Road, Majiwada, Manpada, Kalwa, Wagle Estate, and surrounding locations for Terminal 1 or Terminal 2 departures."
    },
    {
      name: "Thane Car Rental Service",
      description:
        "Choose suitable chauffeur-driven car rentals in Thane for everyday transportation and special travel occasions. Explore Swift Dzire, Hyundai Aura, Ertiga, Kia Carens, and Innova Crysta vehicles according to passenger capacity, rental duration, and destination requirements."
    },
    {
      name: "Thane Car Hire with Driver",
      description:
        "Enjoy convenient transportation without managing traffic navigation and parking arrangements through Thane car hire services with drivers. Suitable private vehicles accommodate business meetings, family celebrations, shopping excursions, airport transfers, and customised multi-day outstation journeys."
    },
    {
      name: "Thane Private Taxi Service",
      description:
        "Experience greater privacy and flexibility with dedicated private taxi rentals across Thane. Personalised chauffeur-driven arrangements accommodate convenient departure schedules, comfortable passenger seating, direct destination transfers, and customised travel itineraries without sharing your reserved vehicle."
    },
    {
      name: "Thane Corporate Cab Service",
      description:
        "Support professional transportation requirements with customised corporate cab arrangements across Thane. DK Tours & Travels accommodates employee pickup and drop enquiries, executive meetings, industrial visits, airport transfers, and personalised monthly corporate transportation packages for business organisations."
    },
    {
      name: "Thane Family Trip Cab",
      description:
        "Create memorable family travel experiences with spacious and comfortable cab rentals from Thane. Suitable Ertiga, Kia Carens, and Innova Crysta vehicles accommodate children, senior citizens, family luggage, convenient rest breaks, and personalised holiday transportation schedules."
    },
    {
      name: "Thane Sightseeing Taxi",
      description:
        "Discover Thane's popular recreational attractions, scenic lakes, religious destinations, and nearby tourist locations with personalised sightseeing taxi rentals. Customise transportation covering Upvan Lake, Masunda Lake, Yeoor Hills access points, and extended Mumbai sightseeing destinations."
    },
    {
      name: "Thane Innova Cab Service",
      description:
        "Toyota Innova rentals provide spacious transportation for family holidays, corporate group journeys, airport transfers, and religious tours from Thane. Practical seating arrangements accommodate passenger comfort, luggage requirements, convenient rest stops, and extended outstation travel itineraries."
    },
    {
      name: "Thane Innova Crysta Rental",
      description:
        "Enhance your travel experience with comfortable Toyota Innova Crysta rentals in Thane. Spacious interiors and versatile seating configurations accommodate premium family vacations, executive transportation, wedding guest transfers, airport journeys, and customised long-distance outstation transportation."
    },
    {
      name: "Thane Ertiga Cab Booking",
      description:
        "Balance passenger comfort and transportation expenses with Maruti Suzuki Ertiga cab booking arrangements in Thane. Flexible seating configurations accommodate family outings, employee transportation, airport transfers, religious pilgrimages, and economical one-way or round-trip outstation packages."
    },
    {
      name: "Thane Swift Dzire Taxi",
      description:
        "Keep your transportation budget manageable with Swift Dzire taxi rentals across Thane. Comfortable air-conditioned interiors and practical luggage arrangements accommodate individual passengers, couples, corporate executives, and small families requiring local or intercity transportation."
    },
    {
      name: "Thane Sedan Cab Service",
      description:
        "Select practical sedan cab rentals for economical transportation across Thane and surrounding destinations. Swift Dzire and Hyundai Aura vehicles accommodate everyday office commutes, airport connections, personal appointments, small family journeys, and comfortable long-distance travel."
    },
    {
      name: "Thane SUV Cab Booking",
      description:
        "Passengers requiring additional seating space and comfortable interiors can explore SUV and MPV cab booking options in Thane. Choose suitable chauffeur-driven vehicles according to passenger count, luggage requirements, journey duration, interior preferences, and transportation budget."
    },
    {
      name: "Thane 7 Seater Taxi",
      description:
        "Arrange convenient small-group transportation with seven-seater taxi rental enquiries in Thane. Explore Ertiga, Kia Carens, and suitable Innova variants while confirming seating capacity including the driver, available luggage space, passenger requirements, and vehicle availability."
    },
    {
      name: "Thane Luxury Car Rental",
      description:
        "Enhance important celebrations and professional journeys with premium car rental enquiries in Thane. Discuss preferred luxury vehicle models, interior comfort, chauffeur arrangements, rental duration, and confirmed specialist vehicle availability for weddings, executive meetings, and special occasions."
    },
    {
      name: "Thane Outstation Taxi Fare",
      description:
        "Prepare your holiday or business transportation budget with customised Thane outstation taxi fare quotations. Rental estimates consider vehicle category, destination distance, journey duration, minimum kilometre requirements, highway tolls, parking expenses, and applicable driver allowances."
    },
    {
      name: "Thane Cab Charges Per Km",
      description:
        "Understand applicable Thane cab charges per kilometre before confirming your transportation arrangements. Compare vehicle categories, total journey distance, minimum daily kilometre allowances, highway tolls, parking fees, driver charges, and additional rental conditions for your itinerary."
    },
    {
      name: "Thane Taxi Service Near Me",
      description:
        "Passengers searching for nearby taxi services in Thane can request convenient doorstep pickup arrangements. DK Tours & Travels accommodates transportation enquiries across Majiwada, Manpada, Vartak Nagar, Pokhran Road, Ghodbunder Road, Kalwa, and surrounding residential locations."
    },
    {
      name: "Thane Cab Booking Contact Number",
      description:
        "Connect with DK Tours & Travels through the official cab booking contact number for personalised Thane transportation enquiries. Discuss pickup addresses, destination details, travel schedules, preferred vehicles, passenger requirements, and customised local or outstation rental quotations."
    },
    {
      name: "Best Outstation Cab Service Thane",
      description:
        "When comparing outstation cab services in Thane, consider passenger comfort, vehicle capacity, rental transparency, driver rest arrangements, and itinerary flexibility. Explore personalised transportation packages for Maharashtra holidays, spiritual journeys, corporate visits, and extended interstate road trips."
    },
    {
      name: "Thane Local Car Rental with Driver",
      description:
        "Manage multiple everyday transportation requirements with personalised local car rentals including a driver in Thane. Flexible rental arrangements accommodate business meetings, shopping excursions, hospital visits, family outings, and customised hourly or full-day city transportation schedules."
    }
  ],

  tableData: [
    ["Cab Service in Thane"],
    ["Thane Cab Service"],
    ["Taxi Service in Thane"],
    ["Thane Taxi Booking"],
    ["Thane Cab Booking Online"],
    ["Best Cab Service in Thane"],
    ["Affordable Taxi Service Thane"],
    ["Cheap Cab Service in Thane"],
    ["24x7 Cab Service Thane"],
    ["24 Hour Taxi Service Thane"],
    ["Local Cab Service Thane"],
    ["Outstation Cab Service Thane"],
    ["One Way Cab Service Thane"],
    ["Round Trip Taxi Service Thane"],
    ["Airport Cab Service Thane"],
    ["Thane Airport Pickup Taxi"],
    ["Thane to Mumbai Airport Cab"],
    ["Thane Car Rental Service"],
    ["Thane Car Hire with Driver"],
    ["Thane Private Taxi Service"],
    ["Thane Corporate Cab Service"],
    ["Thane Family Trip Cab"],
    ["Thane Sightseeing Taxi"],
    ["Thane Innova Cab Service"],
    ["Thane Innova Crysta Rental"],
    ["Thane Ertiga Cab Booking"],
    ["Thane Swift Dzire Taxi"],
    ["Thane Sedan Cab Service"],
    ["Thane SUV Cab Booking"],
    ["Thane 7 Seater Taxi"],
    ["Thane Luxury Car Rental"],
    ["Thane Outstation Taxi Fare"],
    ["Thane Cab Charges Per Km"],
    ["Thane Taxi Service Near Me"],
    ["Thane Cab Booking Contact Number"],
    ["Best Outstation Cab Service Thane"],
    ["Thane Local Car Rental with Driver"]
  ],

  whychoose: [
    {
      WhyChooseheading: "Comfortable And Reliable Cab Service In Thane",
      WhyChoosedescription:
        "DK Tours & Travels provides personalised transportation arrangements for diverse travel requirements across Thane. Suitable chauffeur-driven vehicles accommodate everyday city journeys, professional appointments, family vacations, religious visits, and extended outstation holidays with convenient pickup schedules."
    },
    {
      WhyChooseheading: "Affordable Thane Taxi Fare And Transparent Cab Charges Per Km",
      WhyChoosedescription:
        "Plan your transportation expenses confidently with customised taxi rental quotations. Compare vehicle categories, journey distances, rental duration, minimum kilometre allowances, highway tolls, parking expenses, and applicable driver charges before confirming your preferred transportation package."
    },
    {
      WhyChooseheading: "Flexible Local Outstation One Way And Round Trip Cab Services",
      WhyChoosedescription:
        "Choose transportation arrangements that suit your personal and professional travel schedules. Explore local city rentals, direct one-way transfers, customised round-trip journeys, weekend holiday packages, spiritual pilgrimages, and extended interstate transportation with convenient departure arrangements."
    },
    {
      WhyChooseheading: "Comfortable Swift Dzire Ertiga Kia Carens And Innova Crysta Rentals In Thane",
      WhyChoosedescription:
        "Find suitable vehicles for individual passengers, couples, corporate executives, families, and small travel groups. Explore Swift Dzire, Hyundai Aura, Ertiga, Kia Carens, and Innova Crysta rentals according to passenger capacity, luggage requirements, and journey duration."
    },
    {
      WhyChooseheading: "Dedicated Thane To Mumbai Airport And Navi Mumbai Airport Cab Transfers",
      WhyChoosedescription:
        "Coordinate important flight connections with personalised airport pickup and drop arrangements from Thane. Suitable private vehicles accommodate Mumbai Airport Terminal 1, Terminal 2, Navi Mumbai Airport transfers, passenger luggage requirements, and confirmed departure or arrival schedules."
    },
    {
      WhyChooseheading: "Convenient Doorstep Cab Pickup Across Ghodbunder Road Majiwada And Thane",
      WhyChoosedescription:
        "Begin your journey directly from your preferred pickup address with customised private transportation. Personalised cab arrangements accommodate Ghodbunder Road, Majiwada, Manpada, Wagle Estate, Vartak Nagar, Kalwa, Pokhran Road, and surrounding residential or commercial locations."
    },
    {
      WhyChooseheading: "Customised Corporate Family Trip And Outstation Taxi Packages From Thane",
      WhyChoosedescription:
        "Make professional journeys and recreational holidays convenient with personalised cab rental packages. DK Tours & Travels accommodates employee transportation, executive meetings, family vacations, religious pilgrimages, weekend excursions, and extended sightseeing journeys across Maharashtra and neighbouring states."
    },
    {
      WhyChooseheading: "Easy Online Thane Cab Booking And Flexible Travel Arrangements",
      WhyChoosedescription:
        "Organise your upcoming journey through convenient advance cab booking enquiries with DK Tours & Travels. Share your pickup address, destination details, travel dates, passenger count, and preferred vehicle to receive personalised rental quotations and suitable transportation arrangements."
    }
  ]
};

const faqData = [
  {
    question: "Which travel requirements are covered by Cab Service in Thane?",
    answer: "Pune Taxi Service offers customised transportation options for airport transfers, outstation holidays, corporate travel, local journeys, and family occasions.",
  },
  {
    question: "From which Thane residential areas can passengers request cab pickups?",
    answer: "Pickup enquiries include Majiwada, Manpada, Vartak Nagar, Hiranandani Estate, Pokhran Road, Kasarvadavali, and Ghodbunder Road.",
  },
  {
    question: "Travelling outside Thane for a refreshing weekend break?",
    answer: "Popular outstation destinations include Igatpuri, Lonavala, Malshej Ghat, Bhandardara, Alibaug, Nashik, Mahabaleshwar, and Shirdi.",
  },
  {
    question: "Are direct airport transfers available from Thane?",
    answer: "Advance airport cab enquiries can accommodate transfers to Mumbai Airport and Navi Mumbai International Airport according to flight schedules.",
  },
  {
    question: "What affects the price of private taxi rentals in Thane?",
    answer: "Rental duration, vehicle selection, destination distance, highway tolls, parking expenses, and applicable driver allowances influence the final quotation.",
  },
  {
    question: "Which cars suit long-distance family journeys from Thane?",
    answer: "Ertiga, Kia Carens, Toyota Rumion, and Innova Crysta provide practical seating arrangements for family vacations and pilgrimage journeys.",
  },
  {
    question: "Could businesses arrange regular corporate transportation in Thane?",
    answer: "Corporate rental enquiries can cover employee commuting, executive transfers, client appointments, and industrial visits around Wagle Estate and nearby areas.",
  },
  {
    question: "Is single-direction cab rental possible from Thane to Pune?",
    answer: "One-way cab packages suit passengers requiring direct destination drops without immediate return transportation, subject to route and vehicle availability.",
  },
  {
    question: "Can a hired taxi accommodate multiple sightseeing stops?",
    answer: "Personalised rental itineraries can include religious destinations, tourist attractions, restaurant breaks, and additional pickups under agreed package conditions.",
  },
  {
    question: "Where should customers enquire about advance cab booking in Thane?",
    answer: "Contact Pune Taxi Service with your boarding address, destination, departure schedule, passenger count, and vehicle preference for rental quotations.",
  },
];

const testimonials = [
  {
    id: 1,
    name: "Mr. Amol Ghanekar",
    feedback: "An early airport departure from Hiranandani Estate required advance arrangements. The private sedan rental option suited my travel schedule.",
    rating: 5,
  },
  {
    id: 2,
    name: "Mrs. Ketaki Salgaonkar",
    feedback: "A peaceful weekend in Bhandardara was our family's choice. Pune Taxi Service explained spacious vehicles and customised round-trip rental options.",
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
  "name": "Cab Service in Thane",
  "image": "https://www.dktourstravels.com/assets/images/cab-service-in-thane.webp",
  "description": "From everyday city commutes to long-distance holidays, Cab Service in Thane by DK Tours & Travels caters to diverse transportation needs. Book comfortable Swift Dzire, Ertiga, Toyota Rumion, Kia Carens and Innova Crysta vehicles across Ghodbunder Road, Majiwada, Kasarvadavali, Wagle Estate and nearby areas. Our affordable doorstep taxi rental for airport transfers and outstation travel from Thane offers professional drivers, convenient pickups, flexible booking schedules and customized one-way or round-trip travel packages.",
  "brand": {
    "@type": "Brand",
    "name": "DK Tours & Travels"
  },
  "aggregateRating": {
    "@type": "AggregateRating",
    "ratingValue": "4.8",
    "ratingCount": "16479"
  },
  "offers": {
    "@type": "Offer",
    "priceCurrency": "INR",
    "availability": "https://schema.org/InStock",
    "url": "https://www.dktourstravels.com/cab-service-in-thane"
  }
};




  return (
    <div>


<Helmet>
  <title>Cab Service in Thane | Affordable Doorstep Taxi Rental for Airport Transfers and Outstation Travel | +91 7498222026</title>

  <meta
    name="description"
    content="Choose Cab Service in Thane from DK Tours & Travels for doorstep pickups, airport transfers, local rides and outstation journeys. Call +91 7498222026."
  />

  <meta
    name="keywords"
    content="Cab Service in Thane, Thane Cab Service, Taxi Service in Thane, Thane Taxi Booking, Thane Cab Booking Online, Best Cab Service in Thane, Affordable Taxi Service Thane, Cheap Cab Service in Thane, 24x7 Cab Service Thane, 24 Hour Taxi Service Thane, Local Cab Service Thane, Thane Outstation Cab Service"
  />

  <link
    rel="canonical"
    href="https://www.dktourstravels.com/cab-service-in-thane"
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
              <img src='/images/keyword/42.jpg' alt='img' className='img-fluid' />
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

export default Cabserviceinthane;