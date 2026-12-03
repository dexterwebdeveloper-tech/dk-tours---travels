import BusRatesTable from './BusRatesTable';
import './smallkey.css';
import { Helmet } from 'react-helmet';
import FaqSection from './FAQKeyword';
import FleetHighway from './FleetHighway';
import ContactShowcase from './phoneToWhatsApp';
import TestimonialSectionKeyword from './TestimonialSectionKeyword';

function Mumbaitkhatushyamcab() {


const cardData = {
  keyword: "Mumbai to Khatu Shyam Cab",

  headingDescription:
    "Embark on a spiritually enriching journey to Shri Khatu Shyam Ji Mandir with Mumbai to Khatu Shyam Cab services from DK Tours & Travels. Our customised Rajasthan pilgrimage packages accommodate family devotees, senior citizens, religious groups, and individual travellers seeking comfortable long-distance transportation. Choose Swift Dzire, Ertiga, Kia Carens, Innova Crysta, or Tempo Traveller according to your group size. Enjoy convenient doorstep pickups across Mumbai, Thane, and Navi Mumbai, flexible round-trip arrangements, and personalised temple sightseeing itineraries. Extend your pilgrimage to Salasar Balaji, Jaipur, Ajmer, Pushkar, and other Rajasthan destinations with convenient cab booking assistance.",

  topPlaces: [
    {
      title: "Khatu Shyam Ji Mandir",
      description:
        "Seek divine blessings at Shri Khatu Shyam Ji Mandir in Rajasthan's Sikar district. This renowned pilgrimage destination attracts devotees from across India who visit to experience its spiritual atmosphere, devotional ceremonies, and sacred religious traditions."
    },
    {
      title: "Shyam Kund",
      description:
        "Visit the sacred Shyam Kund near Khatu Shyam Ji Mandir, a significant religious destination associated with the legends of Barbarika. Devotees often include this holy place in their pilgrimage itinerary before proceeding for temple darshan."
    },
    {
      title: "Salasar Balaji Temple",
      description:
        "Extend your Rajasthan pilgrimage to Salasar Balaji Temple, a renowned religious destination dedicated to Lord Hanuman. Comfortable private cab transportation allows devotees to combine Khatu Shyam Ji Darshan and Salasar Balaji visits within a customised multi-day itinerary."
    },
    {
      title: "Jeen Mata Temple",
      description:
        "Discover the sacred Jeen Mata Temple nestled amidst the Aravalli hills in Sikar district. This prominent pilgrimage destination attracts family devotees seeking divine blessings and can be included in an extended Khatu Shyam religious tour package."
    },
    {
      title: "Harshnath Temple",
      description:
        "Explore the historical Harshnath Temple near Sikar, known for its ancient architectural heritage and association with Lord Shiva. Its scenic hilltop surroundings make it an interesting addition to Rajasthan pilgrimage and cultural sightseeing itineraries."
    },
    {
      title: "Rani Sati Dadi Temple",
      description:
        "Experience the devotional atmosphere and beautiful architecture of Rani Sati Dadi Temple in Jhunjhunu. Dedicated cab transportation helps religious travellers combine this prominent pilgrimage destination with Khatu Shyam Ji, Salasar Balaji, and nearby Shekhawati attractions."
    },
    {
      title: "Jaipur",
      description:
        "Discover Rajasthan's royal heritage in Jaipur through attractions such as Hawa Mahal, Amber Fort, City Palace, and Birla Mandir. Extend your Khatu Shyam pilgrimage with customised Jaipur sightseeing, hotel transfers, and comfortable family transportation."
    },
    {
      title: "Ajmer Sharif Dargah",
      description:
        "Visit Ajmer Sharif Dargah, a prominent spiritual destination attracting visitors from diverse religious backgrounds. Flexible Rajasthan cab packages accommodate Ajmer visits alongside Khatu Shyam Ji Darshan, Pushkar sightseeing, and other cultural or religious destinations."
    },
    {
      title: "Brahma Temple",
      description:
        "Explore the renowned Brahma Temple in Pushkar, celebrated for its religious significance and sacred surroundings. Devotees can combine temple darshan, Pushkar Lake visits, traditional market exploration, and nearby Ajmer attractions within an extended Rajasthan pilgrimage."
    },
    {
      title: "Sikar",
      description:
        "Discover Sikar's traditional Rajasthani culture, historical temples, heritage architecture, and vibrant local markets. Comfortable cab transportation accommodates hotel transfers, religious excursions, family visits, and sightseeing across Sikar district and surrounding Shekhawati destinations."
    }
  ],

  services: [
    {
      name: "Mumbai to Khatu Shyam Cab Service",
      description:
        "DK Tours & Travels offers Mumbai to Khatu Shyam cab service for devotees planning a comfortable pilgrimage to Rajasthan. Customised transportation packages accommodate temple darshan, family journeys, scheduled rest breaks, overnight stays, and convenient return travel."
    },
    {
      name: "Khatu Shyam Cab Service from Mumbai",
      description:
        "Begin your devotional journey from Mumbai with dedicated chauffeur-driven transportation to Khatu Shyam Ji Mandir. Flexible cab arrangements accommodate individual devotees, senior citizens, family passengers, and religious groups visiting prominent pilgrimage destinations across Rajasthan."
    },
    {
      name: "Mumbai to Khatu Shyam Cab Package",
      description:
        "Explore customised Mumbai to Khatu Shyam cab packages covering temple visits, accommodation transfers, sightseeing requirements, and return transportation. Include Salasar Balaji, Jeen Mata Temple, Jaipur, Ajmer, or Pushkar according to your preferred pilgrimage duration."
    },
    {
      name: "Mumbai to Khatu Shyamji Cab",
      description:
        "Travel comfortably to Shri Khatu Shyamji Mandir with dedicated private cab transportation from Mumbai. Choose suitable sedan, MPV, or group vehicle rental options according to passenger count, luggage requirements, journey duration, and devotional travel preferences."
    },
    {
      name: "Mumbai to Khatu Shyam Mandir Taxi",
      description:
        "Arrange convenient taxi transportation from Mumbai to the sacred Khatu Shyam Mandir in Rajasthan. Advance reservations help coordinate residential pickups, highway rest stops, hotel transfers, designated temple-area drop locations, and comfortable return journeys."
    },
    {
      name: "Mumbai to Rajasthan Khatu Shyam Cab",
      description:
        "Experience a meaningful interstate pilgrimage from Mumbai to Khatu Shyam Ji Mandir in Rajasthan. Flexible transportation arrangements accommodate extended religious tours, family holidays, overnight accommodation stops, and sightseeing excursions across Sikar and neighbouring districts."
    },
    {
      name: "Mumbai to Sikar Cab Service",
      description:
        "Connect Mumbai with Sikar through dedicated long-distance cab transportation for religious visits, business appointments, family functions, and cultural sightseeing. Suitable rental packages accommodate Khatu Shyam Ji Mandir, Jeen Mata Temple, and surrounding destinations."
    },
    {
      name: "Mumbai to Khatu Shyam Darshan Cab",
      description:
        "Plan a peaceful Khatu Shyam Darshan journey with comfortable private cab transportation from Mumbai. Personalised pilgrimage arrangements accommodate temple visit schedules, family devotees, senior citizens, accommodation transfers, and optional religious excursions to nearby sacred destinations."
    },
    {
      name: "Mumbai to Khatu Shyam Road Trip Taxi",
      description:
        "Enjoy an extended devotional road trip from Mumbai to Khatu Shyam with dedicated taxi transportation. Customised itineraries accommodate scheduled meal stops, highway rest breaks, overnight accommodation, scenic Rajasthan destinations, and flexible temple sightseeing requirements."
    },
    {
      name: "Mumbai to Khatu Shyam Long Distance Cab",
      description:
        "Choose suitable long-distance cab transportation for your Mumbai to Khatu Shyam pilgrimage. Spacious vehicle rental options, planned rest breaks, practical travel schedules, and coordinated accommodation stops help passengers prepare for an extended interstate road journey."
    },
    {
      name: "Mumbai to Khatu Shyam Round Trip Cab",
      description:
        "Organise your complete pilgrimage with Mumbai to Khatu Shyam round-trip cab transportation. Flexible packages accommodate temple darshan, local sightseeing, overnight stays, additional religious destinations, and coordinated return transportation to your agreed pickup location in Mumbai."
    },
    {
      name: "Mumbai to Khatu Shyam Pickup and Drop",
      description:
        "Simplify your pilgrimage transportation with convenient doorstep pickup and drop arrangements from Mumbai, Thane, and Navi Mumbai. Advance booking assistance helps coordinate passenger requirements, departure timings, destination addresses, temple visits, and scheduled return transportation."
    },
    {
      name: "Mumbai to Khatu Shyam AC Cab",
      description:
        "Experience air-conditioned cabin comfort during your extended Rajasthan pilgrimage with AC cab rental arrangements. Explore Swift Dzire, Hyundai Aura, Ertiga, Kia Carens, and Innova Crysta transportation options according to passenger seating and luggage requirements."
    },
    {
      name: "Mumbai to Khatu Shyam SUV Cab",
      description:
        "Passengers seeking additional cabin space can explore suitable SUV and MPV rental options for Mumbai to Khatu Shyam journeys. These transportation arrangements accommodate family groups, senior citizens, religious travellers, and passengers carrying additional pilgrimage luggage."
    },
    {
      name: "Mumbai to Khatu Shyam Innova Crysta Cab",
      description:
        "Enjoy spacious passenger seating and comfortable cabin interiors with Toyota Innova Crysta rental arrangements for Khatu Shyam Darshan. This premium MPV is suitable for family pilgrimages, senior citizen journeys, and extended Rajasthan sightseeing tours."
    },
    {
      name: "Mumbai to Khatu Shyam Tempo Traveller",
      description:
        "Organise group pilgrimage transportation from Mumbai to Khatu Shyam with Tempo Traveller rental enquiries. Suitable seating configurations accommodate religious groups, extended families, community organisations, and devotees planning multi-day temple tours across Rajasthan."
    },
    {
      name: "Mumbai to Khatu Shyam Family Cab Service",
      description:
        "Make your family pilgrimage comfortable with dedicated Mumbai to Khatu Shyam cab transportation. Customised rental packages accommodate children, senior citizens, family luggage, preferred departure schedules, planned rest breaks, and flexible religious sightseeing itineraries."
    },
    {
      name: "Mumbai to Khatu Shyam Corporate Cab",
      description:
        "Arrange dedicated corporate cab transportation for company groups, management executives, employee religious tours, and organised spiritual outings to Khatu Shyam. Flexible vehicle rental enquiries accommodate group seating requirements, accommodation transfers, and scheduled interstate transportation."
    },
    {
      name: "Mumbai to Khatu Shyamji Outstation (Roundtrip) Cabs",
      description:
        "Reserve dedicated outstation round-trip cabs for your Mumbai to Khatu Shyamji pilgrimage with DK Tours & Travels. Customised multi-day packages accommodate temple visits, Rajasthan sightseeing, hotel transfers, scheduled rest breaks, and convenient return journeys."
    },
    {
      name: "Mumbai to Rajasthan Cab",
      description:
        "Explore Rajasthan's spiritual destinations, royal palaces, historical forts, and cultural attractions with comfortable cab transportation from Mumbai. Flexible interstate rental packages accommodate family holidays, religious pilgrimages, business visits, and extended multi-city sightseeing journeys."
    },
    {
      name: "Mumbai to Rajasthan Taxi",
      description:
        "Travel across Rajasthan with dedicated chauffeur-driven taxi transportation from Mumbai. Choose suitable sedan, MPV, or group vehicle rental options for religious journeys, family vacations, cultural excursions, corporate appointments, and personalised interstate travel itineraries."
    },
    {
      name: "Mumbai to Rajasthan Cab Service",
      description:
        "DK Tours & Travels assists passengers with Mumbai to Rajasthan cab transportation for popular destinations including Jaipur, Udaipur, Jodhpur, Ajmer, Sikar, and Khatu Shyam. Flexible rental arrangements accommodate one-way transfers and extended round-trip tour packages."
    },
    {
      name: "Mumbai to Rajasthan Taxi Booking",
      description:
        "Prepare for your Rajasthan journey through advance taxi booking assistance with DK Tours & Travels. Share your pickup address, destination details, travel dates, passenger count, preferred vehicle, and sightseeing requirements to receive customised transportation quotations."
    },
    {
      name: "Cab from Mumbai to Rajasthan",
      description:
        "Arrange dedicated cab transportation from Mumbai to your preferred destination in Rajasthan. Personalised rental packages accommodate residential drops, hotel transfers, religious pilgrimages, family functions, business appointments, and extended sightseeing journeys across multiple Rajasthan cities."
    },
    {
      name: "Taxi from Mumbai to Rajasthan",
      description:
        "Enjoy flexible private taxi transportation from Mumbai to Rajasthan for personal and professional travel. Suitable vehicle arrangements accommodate individual passengers, couples, families, corporate executives, and religious groups requiring comfortable long-distance transportation and direct destination transfers."
    },
    {
      name: "Mumbai to Rajasthan Car Rental",
      description:
        "Explore chauffeur-driven car rental packages for Rajasthan journeys from Mumbai. Choose Swift Dzire, Hyundai Aura, Ertiga, Kia Carens, or Innova Crysta according to passenger requirements, luggage capacity, journey duration, sightseeing preferences, and transportation budget."
    },
    {
      name: "Mumbai to Rajasthan One Way Cab",
      description:
        "Arrange direct one-way cab transportation from Mumbai to Rajasthan without requiring an immediate return journey. Suitable rental enquiries accommodate residential transfers, hotel drops, religious visits, business appointments, educational journeys, and passengers planning extended destination stays."
    },
    {
      name: "Mumbai to Rajasthan Drop Taxi",
      description:
        "Reach your preferred Rajasthan destination with dedicated drop taxi transportation from Mumbai. Flexible one-way booking arrangements accommodate Jaipur, Udaipur, Jodhpur, Ajmer, Sikar, Bikaner, Khatu Shyam, and surrounding residential, commercial, or religious destinations."
    },
    {
      name: "Mumbai to Rajasthan Outstation Cab",
      description:
        "Plan an extended interstate journey with Mumbai to Rajasthan outstation cab transportation. Customised rental packages accommodate pilgrimage tours, royal heritage sightseeing, family holidays, corporate travel, overnight accommodation stops, and flexible multi-city transportation requirements."
    },
    {
      name: "Mumbai to Jaipur Cab",
      description:
        "Explore Jaipur's magnificent royal architecture, historical forts, traditional markets, and cultural attractions with comfortable cab transportation from Mumbai. Flexible tour packages accommodate Hawa Mahal, Amber Fort, City Palace, Birla Mandir, and optional Khatu Shyam excursions."
    },
    {
      name: "Mumbai to Jodhpur Cab",
      description:
        "Discover Jodhpur's distinctive blue city landscapes, majestic Mehrangarh Fort, Umaid Bhawan Palace, and traditional Rajasthani culture. Customised cab transportation from Mumbai accommodates family holidays, heritage sightseeing, business visits, hotel transfers, and extended Rajasthan tours."
    },
    {
      name: "Mumbai to Udaipur Cab",
      description:
        "Experience Udaipur's picturesque lakes, royal palaces, and beautiful Aravalli surroundings with dedicated cab transportation from Mumbai. Flexible sightseeing packages accommodate City Palace, Lake Pichola, Fateh Sagar Lake, Jagdish Temple, and nearby cultural destinations."
    },
    {
      name: "Mumbai to Ajmer Cab",
      description:
        "Arrange a spiritually enriching journey from Mumbai to Ajmer with comfortable private cab transportation. Customised travel itineraries accommodate Ajmer Sharif Dargah, Ana Sagar Lake, nearby Pushkar attractions, accommodation transfers, and coordinated return travel requirements."
    },
    {
      name: "Mumbai to Bikaner Cab",
      description:
        "Explore Bikaner's magnificent desert heritage, historical architecture, and traditional Rajasthani attractions with dedicated cab transportation. Flexible tour packages accommodate Junagarh Fort, Karni Mata Temple, Lalgarh Palace, family sightseeing, and extended Rajasthan road journeys."
    },
    {
      name: "Mumbai to Pushkar Cab",
      description:
        "Visit the sacred town of Pushkar with comfortable chauffeur-driven cab transportation from Mumbai. Personalised pilgrimage itineraries accommodate Brahma Temple, Pushkar Lake, Savitri Mata Temple, traditional markets, and optional sightseeing excursions to nearby Ajmer."
    },
    {
      name: "Mumbai to Mount Abu Cab",
      description:
        "Enjoy a refreshing hill station vacation in Mount Abu with dedicated cab transportation from Mumbai. Customised holiday packages accommodate Nakki Lake, Dilwara Jain Temples, Guru Shikhar, Sunset Point, and comfortable family sightseeing across the Aravalli hills."
    },
    {
      name: "Mumbai to Sikar Cab",
      description:
        "Travel conveniently from Mumbai to Sikar for religious pilgrimages, family visits, business appointments, and cultural sightseeing. Suitable cab rental packages accommodate Khatu Shyam Ji Mandir, Jeen Mata Temple, Harshnath Temple, and surrounding Shekhawati destinations."
    },
    {
      name: "Mumbai to Rajasthan Tour Cab",
      description:
        "Discover Rajasthan's diverse spiritual, historical, and cultural destinations with customised tour cab packages from DK Tours & Travels. Multi-day itineraries accommodate Khatu Shyam, Jaipur, Jodhpur, Udaipur, Ajmer, Pushkar, Mount Abu, and coordinated return transportation."
    }
  ],

  tableData: [
    ["Mumbai to Khatu Shyam Cab Service"],
    ["Khatu Shyam Cab Service from Mumbai"],
    ["Mumbai to Khatu Shyam Cab Package"],
    ["Mumbai to Khatu Shyamji Cab"],
    ["Mumbai to Khatu Shyam Mandir Taxi"],
    ["Mumbai to Rajasthan Khatu Shyam Cab"],
    ["Mumbai to Sikar Cab Service"],
    ["Mumbai to Khatu Shyam Darshan Cab"],
    ["Mumbai to Khatu Shyam Road Trip Taxi"],
    ["Mumbai to Khatu Shyam Long Distance Cab"],
    ["Mumbai to Khatu Shyam Round Trip Cab"],
    ["Mumbai to Khatu Shyam Pickup and Drop"],
    ["Mumbai to Khatu Shyam AC Cab"],
    ["Mumbai to Khatu Shyam SUV Cab"],
    ["Mumbai to Khatu Shyam Innova Crysta Cab"],
    ["Mumbai to Khatu Shyam Tempo Traveller"],
    ["Mumbai to Khatu Shyam Family Cab Service"],
    ["Mumbai to Khatu Shyam Corporate Cab"],
    ["Mumbai to Khatu Shyamji Outstation (Roundtrip) Cabs"],
    ["Mumbai to Rajasthan Cab"],
    ["Mumbai to Rajasthan Taxi"],
    ["Mumbai to Rajasthan Cab Service"],
    ["Mumbai to Rajasthan Taxi Booking"],
    ["Cab from Mumbai to Rajasthan"],
    ["Taxi from Mumbai to Rajasthan"],
    ["Mumbai to Rajasthan Car Rental"],
    ["Mumbai to Rajasthan One Way Cab"],
    ["Mumbai to Rajasthan Drop Taxi"],
    ["Mumbai to Rajasthan Outstation Cab"],
    ["Mumbai to Jaipur Cab"],
    ["Mumbai to Jodhpur Cab"],
    ["Mumbai to Udaipur Cab"],
    ["Mumbai to Ajmer Cab"],
    ["Mumbai to Bikaner Cab"],
    ["Mumbai to Pushkar Cab"],
    ["Mumbai to Mount Abu Cab"],
    ["Mumbai to Sikar Cab"],
    ["Mumbai to Rajasthan Tour Cab"]
  ],

  whychoose: [
    {
      WhyChooseheading: "Comfortable And Affordable Mumbai To Khatu Shyam Cab Service",
      WhyChoosedescription:
        "DK Tours & Travels helps devotees organise comfortable long-distance transportation for Khatu Shyam Ji Darshan. Flexible pilgrimage packages accommodate individual travellers, family devotees, senior citizens, religious groups, and extended Rajasthan sightseeing according to their travel requirements."
    },
    {
      WhyChooseheading: "Convenient Doorstep Cab Pickup Across Mumbai Thane And Navi Mumbai",
      WhyChoosedescription:
        "Begin your sacred journey from Andheri, Bandra, Dadar, Borivali, Thane, Vashi, Panvel, or surrounding locations. Advance cab reservations help coordinate residential pickups, preferred departure schedules, passenger requirements, accommodation transfers, and convenient return drop arrangements."
    },
    {
      WhyChooseheading: "Multiple AC Sedan SUV Innova Crysta And Tempo Traveller Rental Options",
      WhyChoosedescription:
        "Choose suitable pilgrimage transportation according to passenger count, luggage requirements, and comfort preferences. Explore economical Swift Dzire and Hyundai Aura sedans, spacious Ertiga and Kia Carens vehicles, premium Innova Crysta, and group Tempo Traveller rental options."
    },
    {
      WhyChooseheading: "Transparent Mumbai To Khatu Shyam Cab Fare And Affordable Tour Packages",
      WhyChoosedescription:
        "Plan your pilgrimage budget with detailed transportation quotations before confirming reservations. Review vehicle category, total journey distance, rental duration, sightseeing requirements, highway tolls, parking expenses, interstate permit charges, and applicable driver allowances according to your itinerary."
    },
    {
      WhyChooseheading: "Flexible One Way And Round Trip Khatu Shyam Darshan Cab Packages",
      WhyChoosedescription:
        "Select transportation arrangements that complement your pilgrimage schedule and destination requirements. Explore direct one-way transfers, extended round-trip packages, multi-day religious tours, overnight accommodation stops, and coordinated return journeys from Khatu Shyam to Mumbai."
    },
    {
      WhyChooseheading: "Customised Khatu Shyam Salasar Balaji And Rajasthan Pilgrimage Tour Packages",
      WhyChoosedescription:
        "Extend your spiritual journey beyond Khatu Shyam Ji Mandir with customised visits to Salasar Balaji, Jeen Mata Temple, Rani Sati Dadi Temple, Jaipur, Ajmer, and Pushkar. Flexible itineraries accommodate preferred religious destinations and sightseeing requirements."
    },
    {
      WhyChooseheading: "Comfortable Long Distance Cab Transportation For Families And Senior Citizens",
      WhyChoosedescription:
        "Plan a comfortable interstate pilgrimage with suitable passenger seating, practical departure schedules, regular rest breaks, and accommodation stops. Dedicated private cab arrangements accommodate family devotees, senior citizens, religious groups, and passengers requiring flexible long-distance travel."
    },
    {
      WhyChooseheading: "Easy Online Mumbai To Khatu Shyam Cab Booking And Advance Reservations",
      WhyChoosedescription:
        "Reserve your preferred pilgrimage transportation through convenient booking assistance with DK Tours & Travels. Share your pickup address, travel dates, passenger count, preferred vehicle, temple sightseeing requirements, and return schedule to receive customised rental quotations."
    }
  ]
};


const faqData = [
  {
    question: "Planning a sacred journey with Mumbai to Khatu Shyam Cab Service?",
    answer: "Pune Taxi Service offers private cab rental options for Khatu Shyam Ji darshan, family pilgrimages, and customised Rajasthan religious tours.",
  },
  {
    question: "Where is the famous Khatu Shyam Ji Temple located?",
    answer: "Shri Khatu Shyam Ji Temple is situated in Khatu village in Rajasthan's Sikar district, attracting devotees throughout the year.",
  },
  {
    question: "What is the approximate distance from Mumbai to Khatu Shyam?",
    answer: "The road distance is approximately 1,200–1,300 kilometres, depending on the selected highway route and Mumbai pickup location.",
  },
  {
    question: "Could Salasar Balaji Darshan be combined with Khatu Shyam Yatra?",
    answer: "Customised pilgrimage itineraries may include Salasar Balaji Temple, Jeen Mata Temple, Rani Sati Temple, and other religious destinations.",
  },
  {
    question: "How many days are suitable for a Mumbai to Khatu Shyam round trip?",
    answer: "A five-to-six-day itinerary may accommodate onward travel, temple darshan, overnight accommodation, nearby sightseeing, and the return journey.",
  },
  {
    question: "Which vehicles provide comfortable transportation for Rajasthan pilgrimages?",
    answer: "Ertiga, Innova Crysta, Kia Carens, Tempo Traveller, and Force Urbania suit different devotional group sizes and luggage requirements.",
  },
  {
    question: "Visiting Khatu Shyam Ji during the famous Falgun Mela?",
    answer: "Early cab reservations are recommended during Falgun Mela, Ekadashi, and religious festivals because of increased pilgrim traffic.",
  },
  {
    question: "Does the Khatu Shyam cab package cover interstate travel expenses?",
    answer: "Verify applicable interstate charges, driver allowances, highway tolls, parking fees, and overnight expenses before confirming your pilgrimage package.",
  },
  {
    question: "Can devotees request overnight halts during the Rajasthan journey?",
    answer: "Flexible itineraries may accommodate overnight stops in Vadodara, Ahmedabad, Udaipur, Ajmer, or other convenient locations along the route.",
  },
  {
    question: "How should families reserve their Mumbai to Khatu Shyam pilgrimage cab?",
    answer: "Share your pilgrimage dates, boarding address, temple itinerary, passenger count, and vehicle preference with Pune Taxi Service.",
  },
];

const testimonials = [
  {
    id: 1,
    name: "Mr. Deepak Khandelwal",
    feedback: "Khatu Shyam Ji and Salasar Balaji darshan were our family's priorities. The customised Rajasthan pilgrimage package suited our travel plans.",
    rating: 5,
  },
  {
    id: 2,
    name: "Mrs. Sunita Maheshwari",
    feedback: "Taking elderly family members to Khatu Shyam required comfortable transportation. Pune Taxi Service explained spacious vehicle options and flexible overnight arrangements.",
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
  "name": "Mumbai to Khatu Shyam Cab",
  "image": "https://www.dktourstravels.com/assets/images/mumbai-to-khatu-shyam-cab.webp",
  "description": "Plan a peaceful devotional journey with Mumbai to Khatu Shyam Cab from DK Tours & Travels. Our Rajasthan religious tour packages for Khatu Shyamji and Salasar Balaji darshan offer comfortable transportation for families, senior citizens and pilgrimage groups. Choose Swift Dzire, Ertiga, Toyota Rumion, Kia Carens or Innova Crysta according to your travel requirements. Arrange professional drivers, doorstep pickups, flexible darshan schedules and convenient one-way or round-trip pilgrimage journeys.",
  "brand": {
    "@type": "Brand",
    "name": "DK Tours & Travels"
  },
  "aggregateRating": {
    "@type": "AggregateRating",
    "ratingValue": "4.8",
    "ratingCount": "21649"
  },
  "offers": {
    "@type": "Offer",
    "priceCurrency": "INR",
    "availability": "https://schema.org/InStock",
    "url": "https://www.dktourstravels.com/mumbai-to-khatu-shyam-cab"
  }
};







  return (
    <div>


<Helmet>
  <title>Mumbai to Khatu Shyam Cab | Rajasthan Religious Tour Packages for Khatu Shyamji and Salasar Balaji Darshan | +91 7498222026</title>

  <meta
    name="description"
    content="Book Mumbai to Khatu Shyam Cab with DK Tours & Travels for Rajasthan religious tour packages, Salasar Balaji darshan and comfortable pilgrimage trips. Call +91 7498222026."
  />

  <meta
    name="keywords"
    content="Mumbai to Khatu Shyam Cab, Mumbai to Khatu Shyam Cab Service, Khatu Shyam Cab Service From Mumbai, Mumbai to Khatu Shyam Cab Package, Mumbai to Khatu Shyamji Cab, Mumbai to Khatu Shyam Taxi, Khatu Shyam Darshan Cab Booking, Mumbai to Salasar Balaji Cab, Rajasthan Religious Tour Package"
  />

  <link
    rel="canonical"
    href="https://www.dktourstravels.com/mumbai-to-khatu-shyam-cab"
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
              <img src='/images/keyword/109.jpg' alt='img' className='img-fluid' />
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

export default Mumbaitkhatushyamcab;