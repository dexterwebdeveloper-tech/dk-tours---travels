import BusRatesTable from './BusRatesTable';
import './smallkey.css';
import { Helmet } from 'react-helmet';
import FaqSection from './FAQKeyword';
import FleetHighway from './FleetHighway';
import ContactShowcase from './phoneToWhatsApp';
import TestimonialSectionKeyword from './TestimonialSectionKeyword';

function Onlinetaxibooking() {




const cardData = {
  keyword: "Online Taxi Booking Mumbai",

  headingDescription:
    "Book your next journey conveniently with Online Taxi Booking Mumbai services from DK Tours & Travels. Whether arranging an airport pickup, planning a family vacation, attending a corporate meeting, or travelling to an outstation destination, our online booking enquiries simplify your transportation requirements. Explore Swift Dzire, Hyundai Aura, Ertiga, Kia Carens, and Innova Crysta rentals according to passenger count and luggage capacity. Choose one-way transfers, round-trip packages, local taxi rentals, and customised holiday transportation. Submit your pickup address, destination, travel date, and vehicle preferences for personalised rental quotations and convenient doorstep cab arrangements across Mumbai, Navi Mumbai, and Thane.",

  topPlaces: [
    {
      title: "Lonavala",
      description:
        "Book comfortable online taxi transportation from Mumbai to Lonavala for refreshing weekend holidays, family picnics, and romantic getaways. Explore scenic valleys, historical caves, beautiful lakes, and mountain viewpoints with customised chauffeur-driven travel arrangements from DK Tours & Travels."
    },
    {
      title: "Nashik",
      description:
        "Arrange your Nashik journey through convenient advance online taxi booking enquiries. Personalised transportation packages accommodate Panchavati sightseeing, religious ceremonies, vineyard visits, corporate appointments, family holidays, and extended spiritual journeys to nearby Trimbakeshwar Jyotirlinga Temple."
    },
    {
      title: "Panchgani",
      description:
        "Enjoy peaceful hill station holidays surrounded by scenic valleys, strawberry farms, and beautiful mountain landscapes in Panchgani. Online cab booking options accommodate family vacations, romantic journeys, educational excursions, resort transfers, and customised weekend sightseeing packages."
    },
    {
      title: "Dapoli",
      description:
        "Discover Dapoli's peaceful beaches, coastal villages, historical attractions, and refreshing natural surroundings with personalised outstation taxi rentals. Arrange convenient online transportation enquiries for family holidays, honeymoon trips, resort stays, and extended Konkan sightseeing journeys."
    },
    {
      title: "Grishneshwar Jyotirlinga Temple",
      description:
        "Organise a sacred pilgrimage to Grishneshwar Jyotirlinga Temple through convenient Mumbai online taxi booking arrangements. Comfortable chauffeur-driven transportation accommodates family devotees, senior citizens, religious groups, and extended sightseeing visits to Ellora Caves and Chhatrapati Sambhajinagar."
    },
    {
      title: "Daman",
      description:
        "Experience relaxing coastal holidays, historical Portuguese architecture, beautiful beaches, and recreational attractions in Daman. DK Tours & Travels accommodates online taxi booking enquiries for family vacations, friends' outings, corporate excursions, and customised weekend transportation packages."
    },
    {
      title: "Matheran",
      description:
        "Plan a refreshing escape to Matheran's peaceful hill station surroundings, scenic viewpoints, and forest trails. Personalised online cab reservations accommodate transportation to Neral or Dasturi Naka, followed by permitted local travel within the vehicle-restricted hill station."
    },
    {
      title: "Ujjain",
      description:
        "Reserve comfortable long-distance taxi transportation for a spiritual journey to Ujjain's sacred Mahakaleshwar Jyotirlinga Temple. Customised online booking enquiries accommodate religious ceremonies, family pilgrimages, senior citizen travel, and extended spiritual sightseeing packages across Madhya Pradesh."
    },
    {
      title: "Surat",
      description:
        "Connect Mumbai with Surat's prominent textile markets, diamond trading establishments, industrial areas, and cultural attractions through online taxi reservations. Flexible chauffeur-driven transportation accommodates business professionals, family travellers, commercial appointments, and personalised interstate travel requirements."
    },
    {
      title: "Tarkarli",
      description:
        "Explore Tarkarli's beautiful coastline, peaceful beaches, scenic backwaters, and nearby historical attractions with customised outstation taxi transportation. Online cab booking enquiries accommodate family vacations, romantic holidays, resort transfers, and extended Konkan journeys according to your preferred itinerary."
    }
  ],

  services: [
    {
      name: "Online Taxi Booking Mumbai",
      description:
        "DK Tours & Travels offers convenient online taxi booking enquiries in Mumbai for airport transfers, corporate journeys, family outings, and outstation holidays. Submit your travel requirements to receive personalised vehicle options, rental quotations, and suitable pickup arrangements."
    },
    {
      name: "Book Taxi Online in Mumbai",
      description:
        "Arrange your upcoming journey without unnecessary transportation planning by booking a taxi online in Mumbai. Provide your pickup location, destination address, travel date, passenger count, and preferred vehicle category for customised chauffeur-driven rental quotations."
    },
    {
      name: "Mumbai Online Cab Booking",
      description:
        "Simplify local and long-distance transportation through Mumbai online cab booking arrangements. Flexible private vehicle options accommodate professional appointments, residential transfers, family celebrations, airport connections, and personalised holiday journeys across Maharashtra and neighbouring states."
    },
    {
      name: "Online Cab Service Mumbai",
      description:
        "Access personalised transportation enquiries through convenient online cab services in Mumbai. Explore suitable chauffeur-driven vehicles for shopping excursions, corporate meetings, airport pickups, religious pilgrimages, weekend holidays, and customised multi-destination travel according to your requirements."
    },
    {
      name: "Mumbai Taxi Booking Online",
      description:
        "Prepare for your next journey through Mumbai taxi booking online enquiries with DK Tours & Travels. Share your preferred departure schedule, passenger requirements, pickup address, destination details, and rental preferences to receive suitable transportation quotations."
    },
    {
      name: "Book a Cab in Mumbai Online",
      description:
        "Finding suitable transportation becomes convenient when you book a cab in Mumbai online. Compare sedan, SUV, and MPV rental options for everyday journeys, business appointments, family holidays, and personalised airport or outstation transportation requirements."
    },
    {
      name: "Mumbai Car Booking Online",
      description:
        "Select a suitable chauffeur-driven vehicle through Mumbai car booking online enquiries. Explore Swift Dzire, Hyundai Aura, Ertiga, Kia Carens, and Innova Crysta rentals according to passenger seating, luggage capacity, travel duration, and your preferred transportation budget."
    },
    {
      name: "Online Taxi Service in Mumbai",
      description:
        "Enjoy convenient access to private transportation arrangements through online taxi services in Mumbai. Personalised rental enquiries accommodate residential pickups, hotel transfers, railway station journeys, corporate appointments, airport connections, and extended outstation travel according to availability."
    },
    {
      name: "Online Cab Reservation Mumbai",
      description:
        "Keep your upcoming travel arrangements organised with advance online cab reservations in Mumbai. Confirm your journey details, suitable vehicle category, passenger count, pickup schedule, and applicable rental conditions before finalising your private transportation package."
    },
    {
      name: "Mumbai One Way Taxi Booking Online",
      description:
        "Passengers requiring direct onward transportation can explore Mumbai one-way taxi booking online options. Personalised chauffeur-driven arrangements accommodate residential relocations, airport transfers, business appointments, family visits, and direct destination drops without mandatory return transportation."
    },
    {
      name: "Mumbai Round Trip Taxi Booking Online",
      description:
        "Coordinate your complete onward and return journeys through convenient online round-trip taxi booking enquiries. Customised Mumbai rental packages accommodate weekend holidays, religious tours, corporate visits, family celebrations, intermediate sightseeing stops, and flexible return schedules."
    },
    {
      name: "Mumbai Airport Taxi Booking Online",
      description:
        "Prepare for your domestic or international flight journey with advance Mumbai airport taxi booking online arrangements. Share confirmed flight details, terminal information, passenger count, luggage requirements, and pickup or drop addresses for personalised airport transportation."
    },
    {
      name: "Mumbai Local Taxi Booking Online",
      description:
        "Navigate Mumbai's commercial districts, residential neighbourhoods, and popular attractions with convenient online local taxi booking. Flexible chauffeur-driven rentals accommodate shopping excursions, hospital appointments, educational visits, professional meetings, and customised city sightseeing according to your schedule."
    },
    {
      name: "Mumbai Outstation Cab Booking Online",
      description:
        "Discover exciting destinations beyond Mumbai through convenient outstation cab booking online enquiries. Explore customised transportation packages to Lonavala, Nashik, Shirdi, Mahabaleshwar, Goa, Daman, Surat, and other popular destinations across Maharashtra and neighbouring states."
    },
    {
      name: "Mumbai Car Rental Booking Online",
      description:
        "Choose personalised chauffeur-driven car rental arrangements through convenient online booking enquiries in Mumbai. Suitable vehicle options accommodate short local journeys, full-day transportation, corporate appointments, airport transfers, family holidays, and extended multi-day outstation travel."
    },
    {
      name: "Mumbai Private Taxi Booking Online",
      description:
        "Maintain privacy and flexibility throughout your journey with dedicated Mumbai private taxi booking online arrangements. Reserve suitable chauffeur-driven transportation for personalised departure schedules, comfortable passenger seating, convenient doorstep pickups, and direct destination transfers."
    },
    {
      name: "Mumbai Corporate Cab Booking Online",
      description:
        "Manage professional transportation requirements through convenient Mumbai corporate cab booking online enquiries. DK Tours & Travels accommodates executive transfers, Bandra Kurla Complex meetings, Andheri office visits, Powai business appointments, corporate conferences, and customised airport transportation."
    },
    {
      name: "Mumbai Family Cab Booking Online",
      description:
        "Make family transportation planning convenient with online cab booking arrangements across Mumbai. Spacious Ertiga, Kia Carens, and Innova Crysta rental options accommodate children, senior citizens, family luggage, recreational outings, pilgrimage journeys, and customised holiday transportation."
    },
    {
      name: "Mumbai Sedan Taxi Booking Online",
      description:
        "Individual passengers, couples, corporate professionals, and small families can explore economical sedan taxi booking online options in Mumbai. Swift Dzire and Hyundai Aura rentals provide practical transportation for local appointments, airport transfers, and outstation journeys."
    },
    {
      name: "Mumbai SUV Cab Booking Online",
      description:
        "Passengers requiring spacious interiors and additional seating can explore Mumbai SUV and MPV cab booking online options. Compare suitable chauffeur-driven vehicles according to group size, luggage requirements, journey duration, interior comfort, and preferred travel budget."
    },
    {
      name: "Mumbai Innova Cab Booking Online",
      description:
        "Reserve spacious Toyota Innova or Innova Crysta transportation through convenient online cab booking enquiries in Mumbai. Suitable vehicle configurations accommodate family vacations, executive airport transfers, corporate group journeys, religious tours, and extended interstate travel requirements."
    },
    {
      name: "Mumbai Ertiga Taxi Booking Online",
      description:
        "Combine practical passenger seating and economical transportation with Mumbai Ertiga taxi booking online arrangements. Maruti Suzuki Ertiga rentals accommodate family outings, airport connections, professional group journeys, weekend excursions, and customised one-way or round-trip transportation packages."
    },
    {
      name: "Mumbai Swift Dzire Booking Online",
      description:
        "Keep your transportation expenses manageable with convenient Mumbai Swift Dzire booking online enquiries. Comfortable air-conditioned interiors and practical luggage arrangements accommodate individual travellers, couples, corporate employees, and small families planning local or outstation journeys."
    },
    {
      name: "Mumbai 7 Seater Cab Booking Online",
      description:
        "Arrange comfortable small-group transportation through Mumbai seven-seater cab booking online options. Explore Ertiga, Kia Carens, and suitable Innova variants while confirming seating capacity including the driver, luggage space, passenger requirements, and vehicle availability."
    },
    {
      name: "Mumbai AC Taxi Booking Online",
      description:
        "Travel comfortably during Mumbai's warm and humid weather with air-conditioned taxi booking online arrangements. Suitable sedan, SUV, and MPV rentals accommodate corporate appointments, airport connections, family outings, local sightseeing, and extended outstation road journeys."
    },
    {
      name: "Mumbai Luxury Car Booking Online",
      description:
        "Special celebrations, executive meetings, weddings, and premium travel occasions require suitable transportation arrangements. Request Mumbai luxury car booking online quotations from DK Tours & Travels according to confirmed vehicle availability, passenger requirements, and interior preferences."
    },
    {
      name: "Instant Taxi Booking Mumbai",
      description:
        "Travellers requiring transportation at short notice can submit instant taxi booking enquiries in Mumbai. Provide your current pickup address, destination, passenger count, and preferred vehicle to check available transportation arrangements and receive applicable rental quotations."
    },
    {
      name: "Same Day Cab Booking Mumbai",
      description:
        "Arrange transportation for unexpected appointments, family visits, airport connections, and immediate travel requirements through same-day cab booking enquiries in Mumbai. Suitable chauffeur-driven vehicles can be arranged according to confirmed driver availability and your preferred departure schedule."
    },
    {
      name: "Advance Taxi Booking Mumbai",
      description:
        "Avoid unnecessary last-minute transportation arrangements by submitting advance taxi booking enquiries in Mumbai. Plan upcoming airport transfers, wedding transportation, corporate meetings, family vacations, and pilgrimage journeys with confirmed travel details and suitable vehicle reservations."
    },
    {
      name: "24x7 Online Cab Booking Mumbai",
      description:
        "Passengers planning early morning departures, late-night arrivals, or overnight journeys can submit online cab booking enquiries for their preferred travel schedule. Confirm round-the-clock booking support, driver availability, vehicle arrangements, and applicable rental conditions before travelling."
    },
    {
      name: "Affordable Online Taxi Booking Mumbai",
      description:
        "Manage your transportation expenses with affordable online taxi booking enquiries across Mumbai. Compare economical sedan rentals, spacious family vehicles, direct one-way transfers, and customised round-trip quotations according to passenger requirements and your preferred journey budget."
    },
    {
      name: "Best Online Taxi Booking Service Mumbai",
      description:
        "When selecting the best online taxi booking service in Mumbai, consider booking convenience, rental transparency, vehicle suitability, and confirmed pickup arrangements. DK Tours & Travels provides personalised transportation enquiries for corporate, family, airport, and outstation journeys."
    },
    {
      name: "Mumbai Taxi Fare Calculator Online",
      description:
        "Estimate your Mumbai taxi transportation expenses by considering journey distance, vehicle category, rental duration, highway tolls, and applicable additional charges. Request personalised fare calculations from DK Tours & Travels before confirming your preferred transportation package."
    },
    {
      name: "Mumbai Cab Booking Contact Number",
      description:
        "Connect with DK Tours & Travels using the cab booking contact number displayed on our website. Discuss your travel requirements, pickup location, destination details, vehicle preferences, rental quotations, and suitable local or outstation transportation arrangements."
    },
    {
      name: "Mumbai Outstation Taxi Booking Online",
      description:
        "Prepare for your next pilgrimage, business journey, or relaxing holiday through Mumbai outstation taxi booking online enquiries. Customise transportation to Panchgani, Dapoli, Ujjain, Kolhapur, Ahmedabad, Tarkarli, and other prominent destinations according to your travel itinerary."
    },
    {
      name: "Mumbai Airport Transfer Booking Online",
      description:
        "Coordinate convenient airport connections through Mumbai airport transfer booking online arrangements. Personalised chauffeur-driven transportation accommodates Chhatrapati Shivaji Maharaj International Airport pickups, Navi Mumbai Airport transfers, passenger luggage requirements, and direct residential or commercial destination drops."
    },
    {
      name: "Mumbai Car Hire Booking Online",
      description:
        "Hire a suitable private car with a driver through convenient Mumbai online car hire booking enquiries. Flexible rental arrangements accommodate professional appointments, local sightseeing, airport transfers, family celebrations, weekend holidays, and extended multi-destination outstation journeys."
    },
    {
      name: "Mumbai Cab Reservation Service",
      description:
        "Organise your upcoming transportation requirements with personalised Mumbai cab reservation services from DK Tours & Travels. Confirm your travel dates, pickup schedule, destination address, passenger count, preferred vehicle, and rental conditions for suitable journey arrangements."
    },
    {
      name: "Quick Taxi Booking Mumbai",
      description:
        "Simplify transportation planning with quick Mumbai taxi booking enquiries for personal and professional journeys. Submit essential travel details to request suitable vehicle options, personalised rental quotations, and convenient pickup arrangements according to confirmed driver and vehicle availability."
    }
  ],

  tableData: [
    ["Online Taxi Booking Mumbai"],
    ["Book Taxi Online in Mumbai"],
    ["Mumbai Online Cab Booking"],
    ["Online Cab Service Mumbai"],
    ["Mumbai Taxi Booking Online"],
    ["Book a Cab in Mumbai Online"],
    ["Mumbai Car Booking Online"],
    ["Online Taxi Service in Mumbai"],
    ["Online Cab Reservation Mumbai"],
    ["Mumbai One Way Taxi Booking Online"],
    ["Mumbai Round Trip Taxi Booking Online"],
    ["Mumbai Airport Taxi Booking Online"],
    ["Mumbai Local Taxi Booking Online"],
    ["Mumbai Outstation Cab Booking Online"],
    ["Mumbai Car Rental Booking Online"],
    ["Mumbai Private Taxi Booking Online"],
    ["Mumbai Corporate Cab Booking Online"],
    ["Mumbai Family Cab Booking Online"],
    ["Mumbai Sedan Taxi Booking Online"],
    ["Mumbai SUV Cab Booking Online"],
    ["Mumbai Innova Cab Booking Online"],
    ["Mumbai Ertiga Taxi Booking Online"],
    ["Mumbai Swift Dzire Booking Online"],
    ["Mumbai 7 Seater Cab Booking Online"],
    ["Mumbai AC Taxi Booking Online"],
    ["Mumbai Luxury Car Booking Online"],
    ["Instant Taxi Booking Mumbai"],
    ["Same Day Cab Booking Mumbai"],
    ["Advance Taxi Booking Mumbai"],
    ["24x7 Online Cab Booking Mumbai"],
    ["Affordable Online Taxi Booking Mumbai"],
    ["Best Online Taxi Booking Service Mumbai"],
    ["Mumbai Taxi Fare Calculator Online"],
    ["Mumbai Cab Booking Contact Number"],
    ["Mumbai Outstation Taxi Booking Online"],
    ["Mumbai Airport Transfer Booking Online"],
    ["Mumbai Car Hire Booking Online"],
    ["Mumbai Cab Reservation Service"],
    ["Quick Taxi Booking Mumbai"]
  ],

  whychoose: [
    {
      WhyChooseheading: "Easy And Convenient Online Taxi Booking In Mumbai",
      WhyChoosedescription:
        "DK Tours & Travels simplifies transportation planning through convenient online taxi booking enquiries. Submit your travel dates, pickup address, destination details, passenger count, and preferred vehicle category to receive personalised rental quotations for your upcoming journey."
    },
    {
      WhyChooseheading: "Affordable Online Cab Booking With Transparent Taxi Fare Quotations",
      WhyChoosedescription:
        "Understand your transportation expenses before confirming a reservation. Compare suitable vehicle categories, journey kilometres, rental duration, highway tolls, parking expenses, waiting charges, and applicable driver allowances to select a taxi package matching your preferred travel budget."
    },
    {
      WhyChooseheading: "Flexible Online Booking For Local Outstation One Way And Round Trip Taxis",
      WhyChoosedescription:
        "Different journeys require different transportation arrangements. Explore convenient online booking options for Mumbai local rentals, direct one-way drops, customised round-trip packages, weekend holidays, religious pilgrimages, and extended interstate journeys with personalised departure and return schedules."
    },
    {
      WhyChooseheading: "Online Sedan Ertiga Kia Carens And Innova Crysta Cab Reservations",
      WhyChoosedescription:
        "Select suitable chauffeur-driven vehicles according to passenger count, luggage requirements, journey duration, and interior comfort. Explore Swift Dzire, Hyundai Aura, Ertiga, Kia Carens, and Innova Crysta rentals for individual passengers, corporate executives, families, and small groups."
    },
    {
      WhyChooseheading: "Convenient Online Mumbai Airport Pickup And Drop Taxi Booking",
      WhyChoosedescription:
        "Prepare for your flight journey with personalised advance airport transportation enquiries. Coordinate Mumbai Airport Terminal 1, Terminal 2, and Navi Mumbai Airport pickups or drops according to confirmed flight schedules, passenger requirements, luggage capacity, and destination details."
    },
    {
      WhyChooseheading: "Advance Same Day And Flexible Taxi Booking Arrangements In Mumbai",
      WhyChoosedescription:
        "Whether planning a holiday in advance or requiring transportation at short notice, request suitable cab arrangements through DK Tours & Travels. Personalised booking enquiries accommodate professional appointments, airport connections, family journeys, and urgent transportation requirements subject to availability."
    },
    {
      WhyChooseheading: "Dedicated Online Cab Booking For Corporate Family And Outstation Travel",
      WhyChoosedescription:
        "Organise professional commitments and memorable family holidays through customised online cab reservations. Suitable chauffeur-driven transportation accommodates corporate meetings, executive transfers, family picnics, pilgrimage tours, weekend excursions, and extended sightseeing journeys across Maharashtra and neighbouring states."
    },
    {
      WhyChooseheading: "Convenient Doorstep Taxi Pickup Across Mumbai Navi Mumbai And Thane",
      WhyChoosedescription:
        "Begin your journey directly from your preferred location with personalised doorstep pickup arrangements. Online taxi booking enquiries accommodate residential societies, hotels, corporate offices, airports, and accessible locations across Mumbai, Navi Mumbai, Thane, and surrounding areas."
    }
  ]
};


const faqData = [
  {
    question: "Can I arrange my Mumbai taxi journey without visiting a travel office?",
    answer: "Online Taxi Booking Mumbai with Pune Taxi Service simplifies rental enquiries for airport transfers, local journeys, and outstation trips.",
  },
  {
    question: "What information should passengers enter while booking a taxi online?",
    answer: "Essential details include pickup address, destination, departure date, travel time, passenger count, and preferred vehicle category.",
  },
  {
    question: "Which outstation routes can be booked online from Mumbai?",
    answer: "Popular destinations include Pune, Kolhapur, Shirdi, Bhimashankar, Igatpuri, Alibaug, Ahmedabad, Hyderabad, and Bangalore.",
  },
  {
    question: "Will I receive a fare estimate before confirming my Mumbai taxi?",
    answer: "Request a detailed quotation covering rental charges, kilometre limits, applicable tolls, parking expenses, and driver allowances before confirmation.",
  },
  {
    question: "Already booked your flight and need onward transportation?",
    answer: "Advance airport taxi reservations can accommodate domestic and international arrivals according to terminal details and preferred departure schedules.",
  },
  {
    question: "Does online cab booking in Mumbai offer different vehicle choices?",
    answer: "Available vehicle enquiries include Swift Dzire, Hyundai Aura, Toyota Rumion, Ertiga, Kia Carens, and Innova Crysta.",
  },
  {
    question: "Is advance taxi reservation recommended during weekends and festivals?",
    answer: "Early reservations help passengers secure preferred vehicle categories during public holidays, festive celebrations, wedding seasons, and busy weekends.",
  },
  {
    question: "Can an existing online taxi reservation be modified?",
    answer: "Changes to pickup timings, destinations, or vehicle preferences depend on availability and applicable booking modification policies.",
  },
  {
    question: "Are online taxi bookings accepted from Navi Mumbai and Thane?",
    answer: "Pickup enquiries include Vashi, Nerul, Kharghar, Airoli, Ghodbunder Road, Kalwa, and surrounding metropolitan areas.",
  },
  {
    question: "When is an online Mumbai taxi booking considered confirmed?",
    answer: "Your reservation is confirmed once Pune Taxi Service verifies vehicle availability, journey details, agreed pricing, and applicable payment requirements.",
  },
];

const testimonials = [
  {
    id: 1,
    name: "Mr. Siddhant Rane",
    feedback: "Booking transportation for an upcoming Pune conference was straightforward. The online rental enquiry helped me compare vehicles and understand travel charges.",
    rating: 5,
  },
  {
    id: 2,
    name: "Mrs. Pranali Mhatre",
    feedback: "Instead of searching for taxis at the airport, we arranged our journey beforehand. Pune Taxi Service explained suitable family car options.",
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
  "name": "Online Taxi Booking Mumbai",
  "image": "https://www.dktourstravels.com/assets/images/online-taxi-booking-mumbai.webp",
  "description": "Arrange your next journey conveniently with Online Taxi Booking Mumbai from DK Tours & Travels. Reserve comfortable Swift Dzire, Ertiga, Toyota Rumion, Kia Carens and Innova Crysta vehicles for airport transfers, corporate travel, family outings and outstation trips. Our advance car reservation service for airport transfers and intercity journeys offers professional drivers, doorstep pickups and flexible travel schedules. Select one-way drops, round-trip rentals or customized travel packages according to your preferred destination and budget.",
  "brand": {
    "@type": "Brand",
    "name": "DK Tours & Travels"
  },
  "aggregateRating": {
    "@type": "AggregateRating",
    "ratingValue": "4.8",
    "ratingCount": "21386"
  },
  "offers": {
    "@type": "Offer",
    "priceCurrency": "INR",
    "availability": "https://schema.org/InStock",
    "url": "https://www.dktourstravels.com/online-taxi-booking-mumbai"
  }
};







  return (
    <div>


<Helmet>
  <title>Online Taxi Booking Mumbai | Advance Car Reservation for Airport Transfers and Intercity Journeys | +91 7498222026</title>

  <meta
    name="description"
    content="Choose Online Taxi Booking Mumbai with DK Tours & Travels for airport pickups, outstation trips and advance car reservations. Call +91 7498222026."
  />

  <meta
    name="keywords"
    content="Online Taxi Booking Mumbai, Book Taxi Online in Mumbai, Mumbai Online Cab Booking, Online Cab Service Mumbai, Mumbai Taxi Booking Online, Book a Cab in Mumbai Online, Mumbai Car Booking Online, Online Taxi Service in Mumbai, Online Cab Reservation Mumbai, Mumbai One Way Taxi Booking Online, Mumbai Outstation Cab Booking, Mumbai Airport Taxi Booking"
  />

  <link
    rel="canonical"
    href="https://www.dktourstravels.com/online-taxi-booking-mumbai"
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
              <img src='/images/keyword/34.jpg' alt='img' className='img-fluid' />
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

export default Onlinetaxibooking;