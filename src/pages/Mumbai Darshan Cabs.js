import BusRatesTable from './BusRatesTable';
import './smallkey.css';
import { Helmet } from 'react-helmet';
import FaqSection from './FAQKeyword';
import FleetHighway from './FleetHighway';
import ContactShowcase from './phoneToWhatsApp';
import TestimonialSectionKeyword from './TestimonialSectionKeyword';

function Mumbaidarshancabs() {




const cardData = {
  keyword: "Mumbai Darshan Cabs",

  headingDescription:
    "Discover the vibrant culture, historical landmarks, sacred temples, and beautiful coastal attractions of Mumbai with Mumbai Darshan Cabs from DK Tours & Travels. Explore iconic destinations including Gateway of India, Marine Drive, Siddhivinayak Temple, Juhu Beach, and Haji Ali Dargah through customised sightseeing packages. Choose comfortable Swift Dzire, Hyundai Aura, Ertiga, Kia Carens, or Innova Crysta rentals for family outings, group tours, and individual sightseeing journeys. Our flexible half-day and full-day Mumbai Darshan transportation options accommodate convenient doorstep pickups, personalised sightseeing itineraries, transparent rental quotations, and easy online cab booking according to your travel preferences.",

  topPlaces: [
    {
      title: "Gateway of India",
      description:
        "Begin your Mumbai Darshan journey at the magnificent Gateway of India, overlooking the Arabian Sea. Explore its historical architecture, waterfront surroundings, and nearby heritage buildings with comfortable private sightseeing cab transportation from DK Tours & Travels."
    },
    {
      title: "Siddhivinayak Temple",
      description:
        "Seek divine blessings at the famous Shri Siddhivinayak Ganpati Temple in Prabhadevi. Customised Mumbai Darshan cab packages accommodate family devotees, senior citizens, and spiritual travellers seeking convenient transportation to Mumbai's prominent religious destinations."
    },
    {
      title: "Marine Drive",
      description:
        "Admire the beautiful Arabian Sea coastline and spectacular city skyline along Marine Drive, popularly known as the Queen's Necklace. Enjoy relaxing evening visits, photography opportunities, and memorable family sightseeing experiences with personalised private taxi transportation."
    },
    {
      title: "Juhu Beach",
      description:
        "Spend enjoyable moments exploring Juhu Beach's sandy coastline, refreshing sea breezes, and popular Mumbai street food. Comfortable sightseeing cab rentals accommodate family outings, recreational visits, romantic excursions, and customised local Mumbai Darshan travel schedules."
    },
    {
      title: "Haji Ali Dargah",
      description:
        "Experience the spiritual atmosphere and distinctive coastal architecture of Haji Ali Dargah. Personalised Mumbai Darshan taxi transportation accommodates religious visitors, cultural enthusiasts, and family travellers with convenient transfers to accessible locations near the sacred landmark."
    },
    {
      title: "Chhatrapati Shivaji Maharaj Terminus",
      description:
        "Explore the magnificent Victorian Gothic architecture of Chhatrapati Shivaji Maharaj Terminus, a UNESCO World Heritage Site. Customised sightseeing transportation accommodates heritage enthusiasts, photography excursions, educational visits, and travellers discovering Mumbai's remarkable historical railway architecture."
    },
    {
      title: "Mahalakshmi Temple",
      description:
        "Visit the sacred Mahalakshmi Temple overlooking Mumbai's coastal surroundings and experience its peaceful spiritual atmosphere. DK Tours & Travels accommodates personalised religious sightseeing transportation for family devotees, senior citizens, and visitors exploring Mumbai's renowned temples."
    },
    {
      title: "Hanging Gardens",
      description:
        "Relax amidst beautifully maintained gardens, artistic hedges, and scenic city views at Hanging Gardens on Malabar Hill. Comfortable private cab packages accommodate family outings, nature enthusiasts, photography visits, and refreshing sightseeing excursions across South Mumbai."
    },
    {
      title: "Bandra Worli Sea Link",
      description:
        "Experience Mumbai's impressive modern infrastructure and beautiful Arabian Sea views while travelling across the Bandra Worli Sea Link. Personalised city tour cab arrangements accommodate scenic drives, family sightseeing, and convenient transportation between prominent Mumbai neighbourhoods."
    },
    {
      title: "Sanjay Gandhi National Park",
      description:
        "Discover peaceful forest landscapes, natural surroundings, and historical Kanheri Caves within Sanjay Gandhi National Park. Customised Mumbai Darshan transportation accommodates nature enthusiasts, educational excursions, and family outings with transfers to designated park access points."
    }
  ],

  services: [
    {
      name: "Mumbai Darshan Cab",
      description:
        "DK Tours & Travels offers personalised Mumbai Darshan cab transportation for exploring the city's historical monuments, sacred temples, beaches, and cultural attractions. Choose comfortable chauffeur-driven vehicles with flexible sightseeing schedules and convenient doorstep pickup arrangements."
    },
    {
      name: "Mumbai Darshan Taxi",
      description:
        "Experience Mumbai's remarkable attractions at your preferred pace with dedicated Mumbai Darshan taxi rentals. Customised private transportation accommodates family travellers, couples, tourists, and senior citizens visiting prominent landmarks, religious destinations, and beautiful coastal locations."
    },
    {
      name: "Mumbai Darshan Cab Booking",
      description:
        "Organise your upcoming city sightseeing journey through convenient Mumbai Darshan cab booking enquiries. Share your travel date, pickup address, passenger count, preferred vehicle, and sightseeing destinations to receive customised transportation quotations from DK Tours & Travels."
    },
    {
      name: "Mumbai Darshan Tour Package",
      description:
        "Explore Mumbai's cultural heritage, religious attractions, modern infrastructure, and scenic waterfront destinations through customised Mumbai Darshan tour packages. Personalise your sightseeing itinerary according to preferred attractions, available travel duration, passenger requirements, and transportation budget."
    },
    {
      name: "Mumbai Darshan Taxi Service",
      description:
        "Make your Mumbai sightseeing experience convenient with dedicated private Darshan taxi services. Comfortable chauffeur-driven transportation accommodates historical landmark visits, temple tours, shopping excursions, family outings, and personalised city travel arrangements according to your schedule."
    },
    {
      name: "Mumbai Sightseeing Cab",
      description:
        "Discover fascinating tourist attractions across Mumbai with personalised sightseeing cab rentals. Visit Gateway of India, Marine Drive, Hanging Gardens, Juhu Beach, Siddhivinayak Temple, and other prominent destinations through customised chauffeur-driven transportation suited to your itinerary."
    },
    {
      name: "Mumbai Sightseeing Taxi Booking",
      description:
        "Prepare for an enjoyable city exploration experience through advance Mumbai sightseeing taxi booking enquiries. Select suitable private vehicles according to passenger requirements, preferred tourist attractions, sightseeing duration, pickup location, and convenient return transportation arrangements."
    },
    {
      name: "Mumbai City Tour Cab",
      description:
        "Experience the diversity of Mumbai through customised city tour cab transportation covering historical monuments, commercial districts, religious landmarks, and coastal attractions. Flexible sightseeing arrangements accommodate individual tourists, families, corporate visitors, and international travellers exploring the city."
    },
    {
      name: "Mumbai Local Sightseeing Taxi",
      description:
        "Explore Mumbai's popular neighbourhoods, cultural destinations, shopping areas, and scenic attractions with dedicated local sightseeing taxi rentals. Personalised transportation arrangements accommodate multiple destination stops, flexible departure schedules, and convenient pickup or drop locations across Mumbai."
    },
    {
      name: "Mumbai Full Day Darshan Cab",
      description:
        "Spend an entire day discovering Mumbai's renowned tourist attractions with customised full-day Darshan cab packages. Plan visits to historical landmarks, sacred temples, beautiful beaches, and recreational destinations according to traffic conditions and your preferred sightseeing schedule."
    },
    {
      name: "Mumbai Half Day Darshan Cab",
      description:
        "Travellers with limited time can explore selected Mumbai attractions through convenient half-day Darshan cab rentals. Customise a shorter sightseeing itinerary covering nearby historical monuments, religious destinations, waterfront attractions, and shopping locations according to available travel duration."
    },
    {
      name: "Mumbai One Day Sightseeing Cab",
      description:
        "Make the most of your day in Mumbai with personalised one-day sightseeing cab arrangements. Comfortable private transportation accommodates family outings, tourist excursions, cultural visits, and convenient return transfers after exploring your selected city attractions."
    },
    {
      name: "Mumbai Darshan Car Rental",
      description:
        "Select suitable chauffeur-driven car rentals for comfortable Mumbai Darshan journeys with DK Tours & Travels. Explore Swift Dzire, Hyundai Aura, Ertiga, Kia Carens, and Innova Crysta vehicles according to passenger count, interior comfort, and sightseeing requirements."
    },
    {
      name: "Mumbai Darshan Cab Fare",
      description:
        "Prepare your Mumbai sightseeing transportation budget with customised Darshan cab fare quotations. Rental estimates consider vehicle category, sightseeing duration, journey kilometres, parking expenses, applicable tolls, waiting charges, and additional destination stops included in your itinerary."
    },
    {
      name: "Mumbai Darshan Taxi Price",
      description:
        "Compare Mumbai Darshan taxi prices according to your preferred vehicle and sightseeing requirements. Explore economical sedan rentals, spacious family cars, half-day transportation, and customised full-day sightseeing quotations before confirming your preferred city tour package."
    },
    {
      name: "Mumbai Darshan Private Taxi",
      description:
        "Enjoy greater flexibility while exploring Mumbai with dedicated private Darshan taxi rentals. Personalised chauffeur-driven transportation accommodates convenient sightseeing stops, comfortable passenger seating, flexible departure schedules, and customised city exploration without sharing your reserved vehicle."
    },
    {
      name: "Mumbai Darshan Family Tour Cab",
      description:
        "Create memorable family experiences while discovering Mumbai's popular attractions with customised family tour cab packages. Spacious Ertiga, Kia Carens, and Innova Crysta rentals accommodate children, senior citizens, family belongings, and convenient sightseeing breaks throughout the journey."
    },
    {
      name: "Mumbai Darshan Group Tour Cab",
      description:
        "Bring your friends, relatives, or colleagues together for enjoyable Mumbai sightseeing experiences with dedicated group tour transportation. Explore suitable MPV and larger vehicle rental options according to group size, preferred attractions, and confirmed vehicle availability."
    },
    {
      name: "Mumbai Darshan AC Cab",
      description:
        "Stay comfortable while exploring Mumbai's tourist attractions during warm and humid weather with air-conditioned Darshan cab rentals. Suitable sedan, SUV, and MPV vehicles accommodate family sightseeing, religious visits, recreational outings, and personalised city tour arrangements."
    },
    {
      name: "Mumbai Darshan Innova Cab",
      description:
        "Toyota Innova rentals provide spacious transportation for comfortable Mumbai Darshan family journeys and group sightseeing. Practical passenger seating and interior arrangements accommodate senior citizens, children, tourists, and travellers planning multiple attraction visits throughout the day."
    },
    {
      name: "Mumbai Darshan Innova Crysta Cab",
      description:
        "Enhance your Mumbai sightseeing experience with comfortable Toyota Innova Crysta rentals. Spacious interiors and versatile seating arrangements make this vehicle suitable for premium family outings, executive sightseeing tours, religious journeys, and customised full-day city exploration."
    },
    {
      name: "Mumbai Darshan Ertiga Cab",
      description:
        "Balance sightseeing transportation expenses and passenger comfort with Maruti Suzuki Ertiga rentals for Mumbai Darshan. Flexible seating configurations and air-conditioned interiors accommodate family excursions, friends' outings, religious visits, and economical city tour transportation packages."
    },
    {
      name: "Mumbai Darshan Sedan Cab",
      description:
        "Couples, individual tourists, and small families can explore practical sedan cab rentals for Mumbai Darshan. Swift Dzire and Hyundai Aura vehicles provide comfortable passenger seating and economical transportation options for half-day or full-day city sightseeing."
    },
    {
      name: "Mumbai Darshan SUV Cab",
      description:
        "Passengers seeking additional seating space and comfortable interiors can explore SUV and MPV rentals for Mumbai Darshan. Choose suitable chauffeur-driven vehicles according to group size, luggage requirements, sightseeing duration, interior preferences, and transportation budget."
    },
    {
      name: "Mumbai Darshan Swift Dzire Cab",
      description:
        "Keep your city sightseeing transportation expenses manageable with Swift Dzire cab rentals for Mumbai Darshan. Comfortable interiors and practical passenger seating accommodate individual tourists, couples, business visitors, and small families exploring Mumbai's prominent attractions."
    },
    {
      name: "Mumbai Darshan 7 Seater Cab",
      description:
        "Arrange convenient small-group sightseeing transportation with Mumbai Darshan seven-seater cab rentals. Explore suitable Ertiga, Kia Carens, and Innova variants while confirming seating capacity including the driver, passenger requirements, luggage space, and preferred vehicle availability."
    },
    {
      name: "Mumbai Darshan Luxury Car Rental",
      description:
        "Discover Mumbai through premium transportation arrangements suited to executive visitors, special occasions, and luxury family outings. Request Mumbai Darshan luxury car rental quotations according to confirmed premium vehicle availability, passenger comfort, interior preferences, and sightseeing requirements."
    },
    {
      name: "Mumbai Airport to Mumbai Darshan Cab",
      description:
        "Begin your city exploration directly after arriving at Mumbai Airport with personalised Mumbai Darshan cab transportation. Coordinate airport pickups, luggage arrangements, selected tourist attractions, accommodation transfers, and onward journeys according to confirmed flight schedules."
    },
    {
      name: "Mumbai Darshan with Driver",
      description:
        "Focus on discovering Mumbai's attractions instead of navigating busy roads and parking locations with chauffeur-driven Darshan cab rentals. Personalised transportation accommodates historical sightseeing, religious visits, shopping excursions, family outings, and flexible destination stops throughout the city."
    },
    {
      name: "Mumbai Tourist Places Cab Booking",
      description:
        "Arrange convenient transportation to Mumbai's renowned tourist places through advance cab booking enquiries. Customise your sightseeing journey covering Gateway of India, Marine Drive, Juhu Beach, Mahalakshmi Temple, Hanging Gardens, and other accessible city attractions."
    },
    {
      name: "Mumbai Gateway of India Sightseeing Cab",
      description:
        "Visit Mumbai's iconic Gateway of India with dedicated private sightseeing cab transportation. Personalised city tour arrangements accommodate waterfront exploration, heritage photography, nearby Colaba shopping destinations, historical architecture, and convenient transfers to other South Mumbai attractions."
    },
    {
      name: "Mumbai Siddhivinayak Temple Darshan Cab",
      description:
        "Plan a peaceful spiritual visit to Shri Siddhivinayak Ganpati Temple with comfortable private Darshan cab transportation. DK Tours & Travels accommodates family devotees, senior citizens, religious visitors, and customised temple sightseeing journeys according to visitor guidelines."
    },
    {
      name: "Mumbai Marine Drive Sightseeing Taxi",
      description:
        "Enjoy Mumbai's beautiful coastal scenery and impressive skyline with personalised Marine Drive sightseeing taxi rentals. Comfortable chauffeur-driven transportation accommodates evening excursions, romantic outings, family sightseeing, photography visits, and customised journeys to nearby South Mumbai attractions."
    },
    {
      name: "Mumbai Darshan Package Booking Online",
      description:
        "Organise your upcoming city exploration through convenient Mumbai Darshan package booking online enquiries. Submit your travel date, pickup location, passenger count, preferred vehicle, and sightseeing requirements to receive personalised transportation quotations from DK Tours & Travels."
    },
    {
      name: "Mumbai One Day Tour Taxi",
      description:
        "Explore selected historical, religious, cultural, and recreational attractions within a single day with customised Mumbai one-day tour taxi packages. Personalised chauffeur-driven arrangements accommodate convenient morning departures, planned sightseeing stops, and flexible return transportation."
    },
    {
      name: "Mumbai Family Sightseeing Package",
      description:
        "Spend quality time with your loved ones while discovering Mumbai's fascinating tourist attractions through customised family sightseeing packages. Comfortable private vehicles accommodate children, senior citizens, convenient refreshments stops, religious visits, beach outings, and personalised city itineraries."
    },
    {
      name: "Mumbai Local Tour Car Rental",
      description:
        "Discover Mumbai's vibrant neighbourhoods, famous landmarks, shopping destinations, and scenic coastal roads with personalised local tour car rentals. Flexible chauffeur-driven transportation accommodates individual visitors, families, corporate guests, and tourists exploring selected city attractions."
    },
    {
      name: "Best Mumbai Darshan Cab Service",
      description:
        "When choosing the best Mumbai Darshan cab service, consider vehicle suitability, passenger comfort, sightseeing flexibility, rental transparency, and convenient pickup arrangements. DK Tours & Travels provides personalised transportation enquiries for family tours, religious visits, and city sightseeing."
    },
    {
      name: "Mumbai Darshan Taxi Charges",
      description:
        "Understand your complete Mumbai Darshan taxi charges before confirming your sightseeing reservation. Applicable expenses may include vehicle rental, journey kilometres, rental duration, parking fees, highway tolls, waiting charges, and additional destination stops beyond the agreed itinerary."
    }
  ],

  tableData: [
    ["Mumbai Darshan Cab"],
    ["Mumbai Darshan Taxi"],
    ["Mumbai Darshan Cab Booking"],
    ["Mumbai Darshan Tour Package"],
    ["Mumbai Darshan Taxi Service"],
    ["Mumbai Sightseeing Cab"],
    ["Mumbai Sightseeing Taxi Booking"],
    ["Mumbai City Tour Cab"],
    ["Mumbai Local Sightseeing Taxi"],
    ["Mumbai Full Day Darshan Cab"],
    ["Mumbai Half Day Darshan Cab"],
    ["Mumbai One Day Sightseeing Cab"],
    ["Mumbai Darshan Car Rental"],
    ["Mumbai Darshan Cab Fare"],
    ["Mumbai Darshan Taxi Price"],
    ["Mumbai Darshan Private Taxi"],
    ["Mumbai Darshan Family Tour Cab"],
    ["Mumbai Darshan Group Tour Cab"],
    ["Mumbai Darshan AC Cab"],
    ["Mumbai Darshan Innova Cab"],
    ["Mumbai Darshan Innova Crysta Cab"],
    ["Mumbai Darshan Ertiga Cab"],
    ["Mumbai Darshan Sedan Cab"],
    ["Mumbai Darshan SUV Cab"],
    ["Mumbai Darshan Swift Dzire Cab"],
    ["Mumbai Darshan 7 Seater Cab"],
    ["Mumbai Darshan Luxury Car Rental"],
    ["Mumbai Airport to Mumbai Darshan Cab"],
    ["Mumbai Darshan with Driver"],
    ["Mumbai Tourist Places Cab Booking"],
    ["Mumbai Gateway of India Sightseeing Cab"],
    ["Mumbai Siddhivinayak Temple Darshan Cab"],
    ["Mumbai Marine Drive Sightseeing Taxi"],
    ["Mumbai Darshan Package Booking Online"],
    ["Mumbai One Day Tour Taxi"],
    ["Mumbai Family Sightseeing Package"],
    ["Mumbai Local Tour Car Rental"],
    ["Best Mumbai Darshan Cab Service"],
    ["Mumbai Darshan Taxi Charges"]
  ],

  whychoose: [
    {
      WhyChooseheading: "Comfortable And Reliable Mumbai Darshan Cab Service",
      WhyChoosedescription:
        "Explore Mumbai's remarkable attractions comfortably with DK Tours & Travels. Personalised chauffeur-driven sightseeing transportation accommodates families, couples, senior citizens, corporate visitors, and individual tourists with convenient doorstep pickups, flexible sightseeing schedules, and suitable passenger seating arrangements."
    },
    {
      WhyChooseheading: "Affordable Mumbai Darshan Cab Fare And Transparent Taxi Charges",
      WhyChoosedescription:
        "Keep your sightseeing transportation budget organised with customised rental quotations. Compare vehicle categories, journey kilometres, sightseeing duration, parking expenses, waiting charges, and applicable tolls before confirming a Mumbai Darshan cab package suited to your requirements."
    },
    {
      WhyChooseheading: "Flexible Mumbai Half Day Full Day And One Day Darshan Packages",
      WhyChoosedescription:
        "Choose a sightseeing schedule that matches your available time and preferred attractions. Explore customised half-day city tours, full-day Mumbai Darshan packages, religious sightseeing journeys, and personalised one-day transportation with convenient departure and return arrangements."
    },
    {
      WhyChooseheading: "Comfortable Sedan Ertiga Kia Carens And Innova Crysta Sightseeing Cabs",
      WhyChoosedescription:
        "Find suitable vehicles for individual tourists, couples, families, and recreational groups. Explore Swift Dzire, Hyundai Aura, Ertiga, Kia Carens, and Innova Crysta rentals according to passenger count, interior comfort, sightseeing duration, and preferred transportation budget."
    },
    {
      WhyChooseheading: "Customised Mumbai Tourist Places Heritage Landmarks And Temple Darshan Tours",
      WhyChoosedescription:
        "Experience Mumbai's rich cultural heritage, spiritual destinations, and scenic coastal attractions through personalised sightseeing transportation. Customise your itinerary covering Gateway of India, Siddhivinayak Temple, Marine Drive, Haji Ali Dargah, Juhu Beach, and other prominent landmarks."
    },
    {
      WhyChooseheading: "Dedicated Mumbai Darshan Cab Packages For Families Groups And Tourists",
      WhyChoosedescription:
        "Make city exploration enjoyable for every passenger with customised private transportation arrangements. DK Tours & Travels accommodates family sightseeing, friends' excursions, corporate recreational outings, senior citizen journeys, international visitors, and personalised religious tours across Mumbai."
    },
    {
      WhyChooseheading: "Convenient Mumbai Airport Hotel Railway Station And Doorstep Cab Pickup",
      WhyChoosedescription:
        "Begin your sightseeing journey directly from your preferred pickup location. Personalised Mumbai Darshan transportation accommodates airport arrivals, hotel pickups, railway station transfers, residential societies, and accessible commercial destinations with convenient departure schedules and customised return arrangements."
    },
    {
      WhyChooseheading: "Easy Online Mumbai Darshan Cab Booking With Personalised Sightseeing Itinerary",
      WhyChoosedescription:
        "Plan your Mumbai exploration through convenient advance online cab booking enquiries. Share your travel date, pickup address, passenger count, preferred vehicle, sightseeing destinations, and available travel duration with DK Tours & Travels to receive customised transportation quotations."
    }
  ]
};


const faqData = [
  {
    question: "Discover Mumbai's famous landmarks with a dedicated Mumbai Darshan Cab?",
    answer: "Pune Taxi Service offers personalised sightseeing rental enquiries covering Mumbai's historical monuments, religious attractions, coastal destinations, and entertainment spots.",
  },
  {
    question: "Which tourist attractions are included in Mumbai Darshan cab packages?",
    answer: "Popular sightseeing destinations include Gateway of India, Marine Drive, Hanging Gardens, Juhu Beach, Bandra Bandstand, and Chhatrapati Shivaji Maharaj Terminus.",
  },
  {
    question: "Is a full-day cab sufficient for exploring Mumbai?",
    answer: "An eight-to-ten-hour sightseeing itinerary can cover several major attractions, depending on traffic conditions, visiting hours, and time spent at each location.",
  },
  {
    question: "Interested in visiting Mumbai's famous temples during city sightseeing?",
    answer: "Religious sightseeing itineraries may include Siddhivinayak Temple, Mahalaxmi Temple, Babulnath Temple, ISKCON Juhu, and other preferred spiritual destinations.",
  },
  {
    question: "What determines the Mumbai Darshan cab package price?",
    answer: "Sightseeing charges depend on vehicle category, rental hours, kilometre limits, parking expenses, and additional destinations included in your itinerary.",
  },
  {
    question: "Which cars are comfortable for Mumbai Darshan family tours?",
    answer: "Ertiga, Kia Carens, and Innova Crysta provide spacious seating, while Swift Dzire suits couples and smaller passenger groups.",
  },
  {
    question: "Can tourists begin Mumbai Darshan directly from their hotel?",
    answer: "Doorstep pickup enquiries can accommodate hotels, residential addresses, railway stations, and airport terminals across Mumbai, subject to service coverage.",
  },
  {
    question: "Are photography and shopping breaks permitted during Mumbai sightseeing?",
    answer: "Customised sightseeing schedules can accommodate photography stops, shopping at Colaba Causeway, restaurant visits, and refreshment breaks within agreed rental hours.",
  },
  {
    question: "Would a Tempo Traveller suit larger Mumbai Darshan groups?",
    answer: "Tempo Traveller and Force Urbania rental options are suitable for educational excursions, family gatherings, corporate outings, and group sightseeing tours.",
  },
  {
    question: "How do tourists reserve Mumbai Darshan Cabs in advance?",
    answer: "Send your sightseeing date, preferred attractions, pickup address, passenger count, and vehicle requirements to Pune Taxi Service for a customised quotation.",
  },
];

const testimonials = [
  {
    id: 1,
    name: "Mr. Suyash Pradhan",
    feedback: "Mumbai's heritage buildings and coastal attractions were fascinating. The customised sightseeing itinerary allowed us to explore our preferred destinations conveniently.",
    rating: 5,
  },
  {
    id: 2,
    name: "Mrs. Anjali Keni",
    feedback: "Siddhivinayak Temple and Marine Drive topped our family sightseeing list. Pune Taxi Service explained comfortable vehicle options and flexible sightseeing arrangements.",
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
  "name": "Mumbai Darshan Cabs",
  "image": "https://www.dktourstravels.com/assets/images/mumbai-darshan-cabs.webp",
  "description": "Discover the iconic landmarks and cultural attractions of Mumbai with Mumbai Darshan Cabs from DK Tours & Travels. Explore Gateway of India, Marine Drive, Siddhivinayak Temple, Haji Ali, Juhu Beach and Bandra through personalized sightseeing itineraries. Our full-day private car rental for Mumbai city sightseeing and family tours offers Swift Dzire, Ertiga, Toyota Rumion, Kia Carens and Innova Crysta. Enjoy professional drivers, convenient hotel pickups, flexible sightseeing schedules and comfortable transportation at competitive fares.",
  "brand": {
    "@type": "Brand",
    "name": "DK Tours & Travels"
  },
  "aggregateRating": {
    "@type": "AggregateRating",
    "ratingValue": "4.8",
    "ratingCount": "17483"
  },
  "offers": {
    "@type": "Offer",
    "priceCurrency": "INR",
    "availability": "https://schema.org/InStock",
    "url": "https://www.dktourstravels.com/mumbai-darshan-cabs"
  }
};






  return (
    <div>

<Helmet>
  <title>Mumbai Darshan Cabs | Full Day Private Car Rental for Mumbai City Sightseeing and Family Tours | +91 7498222026</title>

  <meta
    name="description"
    content="Book Mumbai Darshan Cabs with DK Tours & Travels for famous attractions, temple visits and full-day private city sightseeing tours. Call +91 7498222026."
  />

  <meta
    name="keywords"
    content="Mumbai Darshan Cabs, Mumbai Darshan Taxi, Mumbai Darshan Cab Booking, Mumbai Darshan Tour Package, Mumbai Darshan Taxi Service, Mumbai Sightseeing Cab, Mumbai Sightseeing Taxi Booking, Mumbai City Tour Cab, Mumbai Local Sightseeing Taxi, Mumbai Darshan Car Rental, Mumbai Darshan Innova Crysta Cab, Full Day Mumbai Darshan Cab"
  />

  <link
    rel="canonical"
    href="https://www.dktourstravels.com/mumbai-darshan-cabs"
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
              <img src='/images/keyword/35.jpg' alt='img' className='img-fluid' />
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

export default Mumbaidarshancabs;