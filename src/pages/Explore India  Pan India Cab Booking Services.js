import BusRatesTable from './BusRatesTable';
import './smallkey.css';
import { Helmet } from 'react-helmet';
import FaqSection from './FAQKeyword';
import FleetHighway from './FleetHighway';
import ContactShowcase from './phoneToWhatsApp';
import TestimonialSectionKeyword from './TestimonialSectionKeyword';

function Exploreindiapanindiacab() {




const cardData = {
  keyword: "Explore India / Pan India Cab Booking Services",

  headingDescription:
    "Explore India's magnificent heritage, sacred pilgrimage destinations, scenic mountains, beautiful coastlines, and vibrant cities with Pan India Cab Booking Services from DK Tours & Travels. Whether planning a multi-city business journey, family vacation, interstate road trip, or extended spiritual tour, discover customised chauffeur-driven transportation packages according to your itinerary. Choose from economical sedans, spacious Ertiga, Kia Carens, Innova Crysta, Tempo Traveller, and other available vehicle categories. Arrange one-way transfers, round-trip journeys, multi-destination tours, and long-distance car rentals with flexible travel schedules, convenient pickup arrangements, transparent rental quotations, and personalised booking assistance for destinations across India.",

  topPlaces: [
    {
      title: "Kashmir",
      description:
        "Experience Kashmir's magnificent Himalayan landscapes, picturesque valleys, peaceful lakes, and beautiful gardens through customised road trip packages. Private cab transportation suits family holidays, honeymoon journeys, and extended sightseeing itineraries covering Srinagar, Gulmarg, Pahalgam, and Sonamarg."
    },
    {
      title: "Rajasthan",
      description:
        "Discover Rajasthan's royal palaces, historical forts, colourful markets, desert landscapes, and rich cultural traditions. Multi-city car rental arrangements support memorable journeys covering Jaipur, Udaipur, Jodhpur, Jaisalmer, Ajmer, and other prominent heritage destinations across the state."
    },
    {
      title: "Kerala",
      description:
        "Immerse yourself in Kerala's peaceful backwaters, beautiful beaches, lush tea plantations, and tropical landscapes. Customised chauffeur-driven transportation suits family vacations, honeymoon trips, nature excursions, and extended sightseeing journeys covering Munnar, Alleppey, Thekkady, and Kochi."
    },
    {
      title: "Varanasi",
      description:
        "Witness India's spiritual heritage through visits to Kashi Vishwanath Temple, sacred Ganga Ghats, and traditional religious ceremonies. Private cab pilgrimage packages support family devotees, senior citizens, and extended spiritual journeys covering nearby Sarnath, Prayagraj, and Ayodhya."
    },
    {
      title: "Himachal Pradesh",
      description:
        "Admire spectacular Himalayan mountains, beautiful valleys, pine forests, and peaceful hill stations through customised car rental journeys. Flexible transportation arrangements support family holidays, adventure excursions, honeymoon trips, and multi-destination tours covering Shimla, Manali, Dharamshala, and Dalhousie."
    },
    {
      title: "Goa",
      description:
        "Spend memorable holidays exploring Goa's beautiful beaches, historical churches, colourful markets, and relaxing coastal resorts. Private car rental arrangements suit family vacations, friends' outings, corporate retreats, honeymoon journeys, and customised multi-day coastal sightseeing itineraries."
    },
    {
      title: "Gujarat",
      description:
        "Explore Gujarat's sacred temples, historical landmarks, wildlife destinations, and remarkable cultural attractions through personalised road journeys. Multi-city transportation packages support visits to Dwarka, Somnath, Ahmedabad, Statue of Unity, Rann of Kutch, and other popular destinations."
    },
    {
      title: "Uttarakhand",
      description:
        "Discover Uttarakhand's sacred pilgrimage destinations, scenic Himalayan landscapes, peaceful hill stations, and spiritual centres. Customised cab arrangements support journeys to Haridwar, Rishikesh, Mussoorie, Nainital, and permitted road access points for Char Dham pilgrimage destinations."
    },
    {
      title: "Tamil Nadu",
      description:
        "Explore magnificent Dravidian temples, historical monuments, beautiful coastlines, and scenic hill stations across Tamil Nadu. Chauffeur-driven tour packages suit family vacations, religious pilgrimages, cultural excursions, and multi-destination journeys covering Madurai, Rameswaram, Kanyakumari, Ooty, and Chennai."
    },
    {
      title: "Madhya Pradesh",
      description:
        "Experience central India's spiritual heritage, historical architecture, natural landscapes, and wildlife attractions through comfortable private cab journeys. Personalised transportation packages support visits to Ujjain, Omkareshwar, Indore, Maheshwar, Khajuraho, Sanchi, and other prominent tourist destinations."
    }
  ],

  services: [
    {
      name: "Pan India Cab Booking Service",
      description:
        "DK Tours & Travels offers Pan India cab booking assistance for travellers planning interstate journeys, family holidays, corporate visits, and religious tours. Select suitable vehicle categories, preferred destinations, travel dates, and customised transportation arrangements according to regional availability."
    },
    {
      name: "All India Cab Service",
      description:
        "Connect with prominent cities, tourist destinations, spiritual centres, and commercial establishments through All India cab service enquiries. Flexible transportation arrangements support regional and interstate journeys for individual passengers, corporate professionals, families, and organised travel groups."
    },
    {
      name: "Pan India Taxi Service",
      description:
        "Travel beyond city and state boundaries with personalised Pan India taxi arrangements. Explore suitable chauffeur-driven transportation packages for business appointments, recreational holidays, airport connections, pilgrimage journeys, and extended road trips according to your preferred travel itinerary."
    },
    {
      name: "India Wide Cab Booking",
      description:
        "Simplify transportation planning for journeys across different Indian states through convenient cab booking enquiries. Share your departure city, destination details, travel dates, passenger count, and vehicle requirements to receive suitable quotations based on regional service availability."
    },
    {
      name: "Explore India by Cab",
      description:
        "Discover India's diverse landscapes, historical monuments, sacred temples, cultural traditions, and beautiful tourist destinations through private cab journeys. Customise your road trip with preferred sightseeing stops, comfortable rest breaks, flexible departure schedules, and personalised destination arrangements."
    },
    {
      name: "India Tour Cab Booking",
      description:
        "Organise memorable Indian holidays with customised tour cab booking arrangements from DK Tours & Travels. Explore transportation packages covering hill stations, coastal destinations, heritage cities, wildlife regions, spiritual centres, and multi-day sightseeing journeys according to your travel preferences."
    },
    {
      name: "All India Car Rental Service",
      description:
        "Choose suitable car rental arrangements for personal and professional journeys across India. Explore economical sedans, spacious MPVs, premium cars, and group transportation vehicles according to passenger requirements, journey distance, preferred comfort levels, and confirmed regional availability."
    },
    {
      name: "Pan India Car Rental with Driver",
      description:
        "Enjoy extended road journeys without managing unfamiliar routes, traffic navigation, or parking requirements through chauffeur-driven car rentals. Customised transportation arrangements suit interstate business travel, family vacations, spiritual pilgrimages, and multi-destination sightseeing tours across India."
    },
    {
      name: "India Outstation Cab Service",
      description:
        "Reach destinations beyond your departure city with flexible India outstation cab arrangements. Suitable rental packages support weekend holidays, family visits, corporate appointments, religious journeys, and extended interstate road trips according to confirmed vehicle availability and travel schedules."
    },
    {
      name: "Intercity Taxi Booking India",
      description:
        "Travel conveniently between major Indian cities with customised intercity taxi booking enquiries. Arrange transportation for airport connections, business meetings, educational commitments, family visits, and recreational journeys with suitable vehicle categories and flexible departure or return schedules."
    },
    {
      name: "Long Distance Cab Service India",
      description:
        "Prepare for extended highway journeys with suitable long-distance cab transportation arrangements across India. Discuss passenger comfort, luggage capacity, planned rest breaks, overnight halts, driver arrangements, and journey duration to select a practical rental package."
    },
    {
      name: "Multi City Cab Booking India",
      description:
        "Visit several Indian cities within a single customised travel itinerary through multi-city cab booking arrangements. Flexible transportation packages suit corporate tours, family vacations, heritage excursions, religious pilgrimages, and extended journeys covering multiple destinations and scheduled overnight stays."
    },
    {
      name: "One Way Cab Service Across India",
      description:
        "Passengers planning extended destination stays can explore direct one-way cab transportation across India. Suitable arrangements support airport drops, family visits, corporate appointments, residential relocations, and interstate transfers without requiring immediate return transportation, subject to route availability."
    },
    {
      name: "Round Trip Taxi Booking India",
      description:
        "Coordinate complete onward and return transportation with customised round-trip taxi booking arrangements. Personalised rental packages support family holidays, corporate journeys, religious pilgrimages, intermediate sightseeing stops, and extended interstate travel according to your preferred itinerary and schedule."
    },
    {
      name: "Outstation Car Rental Across India",
      description:
        "Discover destinations beyond your local region through customised outstation car rental enquiries across India. Explore suitable sedan, MPV, SUV, and group vehicle configurations for hill station holidays, coastal vacations, spiritual journeys, and extended interstate transportation requirements."
    },
    {
      name: "India Road Trip Cab Service",
      description:
        "Turn your travel plans into memorable road trip experiences with personalised private cab arrangements. Explore scenic highways, mountain destinations, coastal routes, heritage towns, and countryside attractions while coordinating preferred sightseeing stops, rest breaks, and overnight destinations."
    },
    {
      name: "Pan India Chauffeur Driven Car Rental",
      description:
        "Focus on your holiday activities or professional commitments with chauffeur-driven car rental arrangements across India. Flexible transportation packages support corporate meetings, airport connections, family vacations, destination celebrations, and customised multi-day journeys through unfamiliar cities and regions."
    },
    {
      name: "India Sightseeing Cab Booking",
      description:
        "Discover India's famous tourist attractions, historical landmarks, cultural destinations, and sacred temples through personalised sightseeing cab arrangements. Customise daily itineraries according to preferred attractions, available travel duration, vehicle access restrictions, and confirmed destination operating schedules."
    },
    {
      name: "All India Family Tour Cab",
      description:
        "Create enjoyable family memories with comfortable private cab transportation for holidays across India. Select suitable vehicle configurations according to children, senior citizens, passenger count, luggage requirements, preferred destinations, convenient rest breaks, and customised multi-day sightseeing itineraries."
    },
    {
      name: "India Pilgrimage Tour Cab Service",
      description:
        "Embark on meaningful spiritual journeys with customised pilgrimage cab transportation across India. Explore travel arrangements covering Jyotirlinga temples, Ashtavinayak Darshan, Shirdi, Ayodhya, Varanasi, Tirupati, Char Dham road access points, and other preferred religious destinations."
    },
    {
      name: "Pan India Corporate Cab Service",
      description:
        "Support professional transportation requirements across multiple Indian cities with customised corporate cab arrangements. DK Tours & Travels accommodates enquiries for executive meetings, client visits, business conferences, airport connections, industrial appointments, and coordinated multi-city corporate travel schedules."
    },
    {
      name: "India Airport Transfer Cab Booking",
      description:
        "Coordinate domestic and international flight connections with advance airport transfer cab enquiries across India. Share arrival or departure details, airport terminal information, passenger count, luggage requirements, and destination addresses to arrange suitable transportation according to regional availability."
    },
    {
      name: "Multi Destination Taxi Booking India",
      description:
        "Combine several tourist attractions, cities, and religious destinations within a customised private taxi itinerary. Flexible multi-destination booking arrangements support extended family vacations, heritage tours, corporate journeys, spiritual pilgrimages, and personalised sightseeing schedules across different Indian states."
    },
    {
      name: "All India Innova Crysta Rental",
      description:
        "Enjoy spacious passenger seating and comfortable cabin arrangements with Toyota Innova Crysta rental enquiries for interstate journeys. Suitable transportation packages support family vacations, corporate travel, airport transfers, religious pilgrimages, and extended road trips according to vehicle availability."
    },
    {
      name: "Pan India Innova Cab Service",
      description:
        "Choose Toyota Innova cab transportation for comfortable family and professional journeys across India. Practical seating configurations and spacious interiors suit airport passengers, corporate executives, small travel groups, senior citizens, and customised multi-destination outstation travel arrangements."
    },
    {
      name: "All India Ertiga Cab Booking",
      description:
        "Keep small-group transportation economical with Maruti Suzuki Ertiga cab booking enquiries for journeys across India. Flexible chauffeur-driven packages support family vacations, religious tours, business appointments, airport transfers, and extended interstate journeys according to confirmed passenger capacity."
    },
    {
      name: "Pan India Sedan Taxi Service",
      description:
        "Individual travellers, couples, and small families can explore economical sedan taxi arrangements for intercity journeys across India. Swift Dzire, Toyota Etios, Hyundai Aura, and Honda Amaze rental enquiries suit airport connections, business travel, and customised outstation transportation."
    },
    {
      name: "India SUV Car Rental with Driver",
      description:
        "Passengers requiring additional cabin space can explore chauffeur-driven SUV and MPV rental arrangements for journeys across India. Suitable vehicle configurations support family holidays, mountain road trips, corporate outings, religious journeys, and extended interstate sightseeing according to route conditions."
    },
    {
      name: "Pan India Tempo Traveller Booking",
      description:
        "Bring your entire travel group together with Tempo Traveller booking enquiries for extended journeys across India. Explore suitable seating configurations for corporate outings, destination weddings, family vacations, educational excursions, religious pilgrimages, and customised multi-state group tours."
    },
    {
      name: "India Group Tour Cab Service",
      description:
        "Coordinate shared transportation for organised travel groups with customised India group tour cab arrangements. Suitable vehicle options support family gatherings, corporate retreats, educational excursions, religious associations, friends' outings, and extended sightseeing itineraries across multiple destinations."
    },
    {
      name: "India Luxury Car Rental with Driver",
      description:
        "Enhance important business journeys and special celebrations with luxury chauffeur-driven car rental enquiries across India. Discuss preferred premium vehicle models, passenger seating, cabin amenities, luggage requirements, and customised transportation arrangements according to confirmed regional vehicle availability."
    },
    {
      name: "Book Outstation Cab Anywhere in India",
      description:
        "Planning an outstation journey from a different Indian city? Submit your departure location, destination address, travel dates, passenger count, and vehicle preferences to DK Tours & Travels for suitable transportation quotations and confirmation of route availability."
    },
    {
      name: "Pan India Taxi Fare and Booking",
      description:
        "Prepare your interstate transportation budget with customised Pan India taxi fare quotations. Estimated expenses depend on journey distance, vehicle category, rental duration, applicable kilometre allowances, highway tolls, parking charges, driver allowances, and interstate permit requirements."
    },
    {
      name: "Affordable All India Cab Service",
      description:
        "Manage long-distance transportation expenses by comparing suitable All India cab rental quotations. Explore economical sedan packages, shared group transportation costs, direct one-way transfers, and customised round-trip arrangements according to passenger requirements, destination distances, and preferred travel budgets."
    },
    {
      name: "Best Pan India Cab Booking Service",
      description:
        "Selecting the best Pan India cab booking service involves reviewing route coverage, vehicle condition, passenger comfort, applicable permits, driver arrangements, rental transparency, and booking convenience. DK Tours & Travels provides customised transportation enquiries for diverse interstate travel requirements."
    },
    {
      name: "India Tour Package by Private Cab",
      description:
        "Experience the flexibility of dedicated transportation with customised India tour packages by private cab. Plan preferred destinations, daily sightseeing schedules, intermediate stops, overnight halts, and return journeys according to your family's travel interests and available holiday duration."
    },
    {
      name: "India Holiday Car Rental Service",
      description:
        "Make your upcoming vacation memorable with personalised holiday car rental arrangements across India. Explore transportation packages for hill station retreats, beach holidays, cultural excursions, wildlife destinations, heritage tours, and extended family vacations according to your preferred itinerary."
    },
    {
      name: "Pan India Door to Door Taxi",
      description:
        "Enjoy convenient transportation between preferred pickup and drop locations with door-to-door taxi booking enquiries. Suitable arrangements support residential pickups, hotel transfers, airport connections, corporate destinations, and interstate journeys wherever vehicle access and regional service availability permit."
    },
    {
      name: "India Interstate Cab Booking",
      description:
        "Travel between different Indian states with customised interstate cab booking arrangements. Confirm your planned route, vehicle category, applicable commercial permits, interstate taxes, journey duration, driver allowances, and transportation conditions before finalising your long-distance travel reservation."
    },
    {
      name: "India Long Route Taxi Rental",
      description:
        "Organise extended highway transportation through customised long-route taxi rental enquiries across India. Suitable travel packages consider passenger comfort, luggage capacity, planned overnight halts, driver rest requirements, destination distances, and flexible multi-day transportation schedules."
    }
  ],

  tableData: [
    ["Pan India Cab Booking Service"],
    ["All India Cab Service"],
    ["Pan India Taxi Service"],
    ["India Wide Cab Booking"],
    ["Explore India by Cab"],
    ["India Tour Cab Booking"],
    ["All India Car Rental Service"],
    ["Pan India Car Rental with Driver"],
    ["India Outstation Cab Service"],
    ["Intercity Taxi Booking India"],
    ["Long Distance Cab Service India"],
    ["Multi City Cab Booking India"],
    ["One Way Cab Service Across India"],
    ["Round Trip Taxi Booking India"],
    ["Outstation Car Rental Across India"],
    ["India Road Trip Cab Service"],
    ["Pan India Chauffeur Driven Car Rental"],
    ["India Sightseeing Cab Booking"],
    ["All India Family Tour Cab"],
    ["India Pilgrimage Tour Cab Service"],
    ["Pan India Corporate Cab Service"],
    ["India Airport Transfer Cab Booking"],
    ["Multi Destination Taxi Booking India"],
    ["All India Innova Crysta Rental"],
    ["Pan India Innova Cab Service"],
    ["All India Ertiga Cab Booking"],
    ["Pan India Sedan Taxi Service"],
    ["India SUV Car Rental with Driver"],
    ["Pan India Tempo Traveller Booking"],
    ["India Group Tour Cab Service"],
    ["India Luxury Car Rental with Driver"],
    ["Book Outstation Cab Anywhere in India"],
    ["Pan India Taxi Fare and Booking"],
    ["Affordable All India Cab Service"],
    ["Best Pan India Cab Booking Service"],
    ["India Tour Package by Private Cab"],
    ["India Holiday Car Rental Service"],
    ["Pan India Door to Door Taxi"],
    ["India Interstate Cab Booking"],
    ["India Long Route Taxi Rental"]
  ],

  whychoose: [
    {
      WhyChooseheading: "Comfortable Pan India Cab Booking And All India Taxi Services",
      WhyChoosedescription:
        "DK Tours & Travels provides customised transportation enquiries for travellers exploring destinations across India. Flexible rental arrangements support individual passengers, family groups, corporate professionals, religious devotees, and tourists planning comfortable intercity or extended interstate road journeys."
    },
    {
      WhyChooseheading: "Wide Range Of Sedan SUV MPV Innova Crysta And Tempo Traveller Rental Options",
      WhyChoosedescription:
        "Choose suitable transportation according to passenger count, luggage requirements, journey distance, and comfort preferences. Explore Swift Dzire, Toyota Etios, Ertiga, Kia Carens, Innova Crysta, premium vehicles, and Tempo Traveller rental arrangements according to confirmed regional availability."
    },
    {
      WhyChooseheading: "Affordable Pan India Taxi Fare And Transparent Interstate Car Rental Charges",
      WhyChoosedescription:
        "Understand your expected transportation expenses before confirming long-distance reservations. Customised rental quotations help passengers review vehicle category, journey distance, rental duration, kilometre allowances, highway tolls, interstate permit expenses, parking charges, and applicable driver allowances."
    },
    {
      WhyChooseheading: "Flexible One Way Round Trip Multi City And Multi Destination Cab Booking",
      WhyChoosedescription:
        "Every traveller has different destination preferences and scheduling requirements. Explore direct one-way transfers, complete round-trip holidays, multi-city corporate journeys, and customised multi-destination sightseeing itineraries according to your preferred departure dates, overnight halts, and return schedules."
    },
    {
      WhyChooseheading: "Customised All India Family Holiday Pilgrimage And Sightseeing Tour Packages",
      WhyChoosedescription:
        "Discover India's diverse cultural heritage, sacred temples, scenic mountains, beautiful beaches, and historical landmarks with personalised transportation packages. Plan family vacations, spiritual pilgrimages, heritage excursions, and extended sightseeing journeys according to your interests and preferred destinations."
    },
    {
      WhyChooseheading: "Professional Chauffeur Driven Car Rental For Long Distance Road Trips Across India",
      WhyChoosedescription:
        "Make extended highway journeys convenient with dedicated chauffeur-driven transportation arrangements. Discuss suitable vehicle configurations, route requirements, driver arrangements, scheduled rest breaks, luggage capacity, overnight halts, and passenger comfort before confirming your personalised interstate road trip."
    },
    {
      WhyChooseheading: "Dedicated Pan India Corporate Cab Service Airport Transfers And Group Transportation",
      WhyChoosedescription:
        "Coordinate important professional journeys and organised group travel through customised transportation enquiries. DK Tours & Travels supports executive meetings, business conferences, airport connections, corporate outings, wedding guest transfers, educational excursions, and multi-city group transportation requirements."
    },
    {
      WhyChooseheading: "Easy Online Pan India Cab Booking And Convenient Door To Door Transportation",
      WhyChoosedescription:
        "Prepare for your upcoming Indian road journey through convenient online booking assistance. Share your departure city, pickup address, destination details, travel dates, passenger count, and vehicle preferences to receive customised quotations and confirmation of regional transportation availability."
    }
  ]
};


const faqData = [
  {
    question: "Explore India's diverse destinations with Pan India Cab Booking Services?",
    answer: "Pune Taxi Service offers customised transportation enquiries for interstate holidays, spiritual journeys, heritage tours, corporate travel, and family vacations.",
  },
  {
    question: "Which states can travellers explore through Pan India cab rental packages?",
    answer: "Travel enquiries can cover Maharashtra, Gujarat, Rajasthan, Karnataka, Goa, Madhya Pradesh, Telangana, Uttar Pradesh, and other Indian states.",
  },
  {
    question: "Can a single cab rental package cover multiple Indian cities?",
    answer: "Multi-city itineraries can accommodate several destinations, overnight stays, sightseeing stops, and return journeys according to agreed rental conditions.",
  },
  {
    question: "Discovering India's famous pilgrimage destinations by private taxi?",
    answer: "Customised religious tours may include Varanasi, Ayodhya, Ujjain, Dwarka, Somnath, Tirupati, Shirdi, and various Jyotirlinga temples.",
  },
  {
    question: "Which vehicles are suitable for nationwide road trips?",
    answer: "Swift Dzire, Ertiga, Kia Carens, Innova Crysta, Tempo Traveller, and Force Urbania suit different passenger requirements and travel budgets.",
  },
  {
    question: "What determines Pan India outstation cab rental charges?",
    answer: "Overall pricing considers total kilometres, rental days, vehicle category, interstate permits, highway tolls, parking expenses, and driver allowances.",
  },
  {
    question: "Are personalised heritage tours available through Pan India taxi booking?",
    answer: "Heritage itineraries may include Jaipur, Udaipur, Agra, Delhi, Hampi, Mysore, and other destinations known for historical architecture.",
  },
  {
    question: "Could corporate organisations arrange interstate business transportation?",
    answer: "Dedicated corporate rental enquiries can accommodate industrial visits, executive transfers, business conferences, and multi-city professional assignments across India.",
  },
  {
    question: "Is advance cab reservation recommended for extended India tour packages?",
    answer: "Early booking allows sufficient time to coordinate vehicle selection, route planning, overnight halts, and applicable interstate travel requirements.",
  },
  {
    question: "How can travellers customise their Explore India cab booking package?",
    answer: "Discuss your preferred destinations, journey duration, boarding city, passenger count, and vehicle requirements with Pune Taxi Service for personalised quotations.",
  },
];

const testimonials = [
  {
    id: 1,
    name: "Mr. Ashutosh Bhandarkar",
    feedback: "Exploring Rajasthan's royal cities and Gujarat's heritage attractions required flexible transportation. The customised multi-state cab rental options suited our holiday itinerary.",
    rating: 5,
  },
  {
    id: 2,
    name: "Mrs. Mrunalini Rajput",
    feedback: "Visiting sacred destinations across India was our family's dream. Pune Taxi Service explained spacious vehicles and personalised multi-day pilgrimage packages.",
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
  "name": "Explore India - Pan India Cab Booking Services",
  "image": "https://www.dktourstravels.com/assets/images/pan-india-cab-booking-services.webp",
  "description": "Explore India's diverse landscapes, heritage destinations and spiritual attractions with Pan India Cab Booking Services from DK Tours & Travels. Plan comfortable journeys across Maharashtra, Gujarat, Rajasthan, Karnataka, Goa, Madhya Pradesh and other states. Our customized interstate road trip packages and nationwide chauffeur-driven car rentals include Swift Dzire, Ertiga, Kia Carens, Innova Crysta and Tempo Traveller options. Arrange family vacations, pilgrimage tours, corporate journeys and multiday sightseeing trips with flexible itineraries, professional drivers and convenient pickup arrangements.",
  "brand": {
    "@type": "Brand",
    "name": "DK Tours & Travels"
  },
  "aggregateRating": {
    "@type": "AggregateRating",
    "ratingValue": "4.8",
    "ratingCount": "22864"
  },
  "offers": {
    "@type": "Offer",
    "priceCurrency": "INR",
    "availability": "https://schema.org/InStock",
    "url": "https://www.dktourstravels.com/pan-india-cab-booking-services"
  }
};










  return (
    <div>


<Helmet>
  <title>Pan India Cab Booking Services | Explore India with Customized Interstate Road Trip Packages and Chauffeur Driven Cars | +91 7498222026</title>

  <meta
    name="description"
    content="Explore India with Pan India Cab Booking Services from DK Tours & Travels for interstate road trips, pilgrimage tours and nationwide car rentals. Call +91 7498222026."
  />

  <meta
    name="keywords"
    content="Pan India Cab Booking Services, All India Cab Service, Pan India Taxi Service, India Wide Cab Booking, Explore India by Cab, India Tour Cab Booking, All India Car Rental Service, Pan India Car Rental with Driver, India Outstation Cab Service, Intercity Taxi Booking India, Interstate Road Trip Packages"
  />

  <link
    rel="canonical"
    href="https://www.dktourstravels.com/pan-india-cab-booking-services"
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
              <img src='/images/keyword/57.jpg' alt='img' className='img-fluid' />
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

export default Exploreindiapanindiacab;