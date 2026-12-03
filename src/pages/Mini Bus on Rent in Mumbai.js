import BusRatesTable from './BusRatesTable';
import './smallkey.css';
import { Helmet } from 'react-helmet';
import FaqSection from './FAQKeyword';
import FleetHighway from './FleetHighway';
import ContactShowcase from './phoneToWhatsApp';
import TestimonialSectionKeyword from './TestimonialSectionKeyword';

function Minibusonrentinmumbai() {




const cardData = {
  keyword: "Mini Bus on Rent in Mumbai",

  headingDescription:
    "DK Tours & Travels offers Mini Bus on Rent in Mumbai for comfortable group transportation, corporate events, wedding celebrations, educational excursions, and family holidays. Whether planning a short city journey or an extended outstation tour, explore 20, 25, 27, 30, 32, 35, and 40 seater bus rental options according to your group size and vehicle availability. Choose AC, Non AC, or luxury bus configurations for journeys to Shirdi, Goa, Mahabaleshwar, Nashik, Gujarat, and other destinations. Our flexible transportation packages include convenient pickup arrangements across Mumbai, Navi Mumbai, and Thane, transparent rental quotations, customised itineraries, and easy online mini bus booking assistance.",

  topPlaces: [
    {
      title: "Shirdi",
      description:
        "Bring your entire religious group together for a peaceful pilgrimage to Shri Sai Baba Samadhi Mandir. Mini bus rentals from Mumbai suit family devotees, spiritual associations, senior citizens, and extended pilgrimage journeys covering nearby Shani Shingnapur."
    },
    {
      title: "Goa",
      description:
        "Organise an exciting group holiday exploring Goa's beautiful beaches, historical churches, vibrant markets, and coastal resorts. Spacious bus transportation suits corporate outings, college excursions, extended family vacations, and customised multi-day sightseeing itineraries from Mumbai."
    },
    {
      title: "Mahabaleshwar",
      description:
        "Experience refreshing mountain weather, beautiful valleys, strawberry gardens, and picturesque viewpoints with group transportation to Mahabaleshwar. Mini bus rental packages support school excursions, corporate picnics, family holidays, and extended sightseeing journeys covering nearby Panchgani."
    },
    {
      title: "Ellora Caves",
      description:
        "Discover remarkable rock-cut architecture, ancient sculptures, and India's magnificent cultural heritage at Ellora Caves. Group bus rentals provide convenient transportation for educational excursions, history enthusiasts, college trips, and extended heritage tours around Chhatrapati Sambhajinagar."
    },
    {
      title: "Nashik",
      description:
        "Explore Nashik's sacred temples, scenic vineyards, historical landmarks, and prominent industrial establishments with customised group transportation. Mini bus rentals suit religious associations, corporate employees, educational institutions, family groups, and extended pilgrimage journeys to Trimbakeshwar."
    },
    {
      title: "Kolhapur",
      description:
        "Visit Kolhapur's revered Mahalaxmi Temple, historical palaces, traditional markets, and cultural attractions with comfortable group bus transportation. DK Tours & Travels supports family pilgrimages, educational excursions, religious gatherings, and extended sightseeing journeys covering nearby Jyotiba Temple."
    },
    {
      title: "Ratnagiri",
      description:
        "Enjoy Ratnagiri's scenic coastline, historical forts, beautiful beaches, and traditional Konkani culture through customised mini bus rental packages. Group transportation suits family vacations, educational tours, corporate outings, native place visits, and extended coastal sightseeing journeys."
    },
    {
      title: "Dwarka",
      description:
        "Embark on a sacred group pilgrimage to the renowned Dwarkadhish Temple in Gujarat. Comfortable bus transportation from Mumbai supports religious associations, family devotees, senior citizens, and customised multi-day spiritual journeys covering nearby Nageshwar Jyotirlinga Temple."
    },
    {
      title: "Pune",
      description:
        "Connect Mumbai with Pune's prominent educational institutions, technology parks, industrial establishments, and cultural attractions through dedicated group transportation. Mini bus rentals suit corporate employee transfers, industrial visits, college excursions, wedding celebrations, and organised family journeys."
    },
    {
      title: "Statue of Unity",
      description:
        "Witness the magnificent Statue of Unity and surrounding attractions in Ekta Nagar with convenient group bus transportation. Customised rental packages from Mumbai suit school excursions, corporate outings, family holidays, educational visits, and extended Gujarat sightseeing itineraries."
    }
  ],

  services: [
    {
      name: "Mini Bus on Rent in Mumbai",
      description:
        "DK Tours & Travels offers mini bus rental arrangements in Mumbai for corporate outings, family celebrations, school excursions, and outstation holidays. Select suitable passenger capacities and vehicle configurations according to group size, luggage requirements, and planned travel schedules."
    },
    {
      name: "Mumbai Mini Bus Rental",
      description:
        "Keep your entire travel group together with convenient Mumbai mini bus rental packages. Flexible transportation arrangements support wedding celebrations, religious pilgrimages, employee transfers, educational excursions, and extended interstate journeys with coordinated pickup and return schedules."
    },
    {
      name: "Mini Bus Hire Mumbai",
      description:
        "Hiring a mini bus provides practical transportation for groups travelling together from Mumbai. Explore suitable vehicle options for business conferences, recreational outings, destination weddings, family gatherings, and customised multi-day holidays according to passenger requirements."
    },
    {
      name: "Mini Bus Booking Mumbai",
      description:
        "Reserve suitable group transportation in advance through convenient mini bus booking enquiries. Provide your pickup address, destination details, travel dates, passenger count, luggage requirements, and preferred vehicle configuration to receive customised quotations from DK Tours & Travels."
    },
    {
      name: "Mini Bus Rental Service Mumbai",
      description:
        "Experience convenient shared transportation with dedicated mini bus rental services across Mumbai. Customised packages support corporate events, family functions, airport connections, educational tours, religious gatherings, and outstation holidays without requiring multiple smaller vehicle reservations."
    },
    {
      name: "Mini Bus Car Rental Mumbai",
      description:
        "Groups requiring greater passenger capacity than conventional rental cars can explore mini bus transportation options in Mumbai. Suitable vehicle configurations support family vacations, corporate employee journeys, wedding guest transfers, educational excursions, and extended interstate travel arrangements."
    },
    {
      name: "Mini Bus Hire with Driver Mumbai",
      description:
        "Focus on your group activities while leaving road navigation and vehicle handling to the assigned driver. Chauffeur-driven mini bus hire arrangements in Mumbai suit corporate outings, religious pilgrimages, family celebrations, and customised long-distance transportation itineraries."
    },
    {
      name: "AC Mini Bus Rental Mumbai",
      description:
        "Maintain comfortable cabin temperatures during warm weather and extended highway journeys with AC mini bus rental options. Spacious air-conditioned transportation suits corporate employees, family groups, wedding guests, senior citizens, and organised outstation holiday travellers."
    },
    {
      name: "Non AC Mini Bus Rental Mumbai",
      description:
        "Budget-conscious groups can enquire about Non AC mini bus rental arrangements in Mumbai. Suitable configurations may support short-distance excursions, local event transfers, religious gatherings, employee transportation, and economical group journeys according to weather conditions and vehicle availability."
    },
    {
      name: "20 Seater Mini Bus Mumbai",
      description:
        "Organise medium-sized group journeys with 20 seater mini bus rental enquiries across Mumbai. Practical passenger configurations suit corporate team outings, extended family vacations, wedding guest transfers, educational excursions, and customised religious pilgrimage transportation packages."
    },
    {
      name: "25 Seater Mini Bus Mumbai",
      description:
        "Bring relatives, colleagues, or students together with 25 seater mini bus rental arrangements from Mumbai. Suitable transportation packages support school picnics, corporate events, family celebrations, resort transfers, and extended outstation holidays according to confirmed passenger capacity."
    },
    {
      name: "27 Seater Mini Bus Mumbai",
      description:
        "Plan coordinated group transportation with 27 seater mini bus rental enquiries in Mumbai. Spacious vehicle configurations suit educational tours, industrial visits, wedding transportation, religious associations, corporate picnics, and customised interstate journeys according to passenger requirements."
    },
    {
      name: "30 Seater Mini Bus Mumbai",
      description:
        "Transport larger groups conveniently with 30 seater mini bus rental arrangements from Mumbai. Explore suitable vehicles for employee outings, school excursions, college trips, family gatherings, destination weddings, and organised pilgrimage tours with flexible departure schedules."
    },
    {
      name: "32 Seater Mini Bus Mumbai",
      description:
        "Keep your travel group organised with spacious 32 seater mini bus rental options in Mumbai. Suitable transportation arrangements support corporate conferences, educational excursions, wedding guest transfers, religious journeys, and customised multi-day sightseeing itineraries across neighbouring destinations."
    },
    {
      name: "35 Seater Mini Bus Mumbai",
      description:
        "Groups requiring additional passenger capacity can enquire about 35 seater bus rental configurations in Mumbai. Flexible transportation packages suit institutional excursions, corporate events, family celebrations, religious gatherings, and extended interstate holidays according to confirmed vehicle availability."
    },
    {
      name: "40 Seater Mini Bus Mumbai",
      description:
        "Arrange transportation for large groups through 40 seater bus or equivalent coach rental enquiries in Mumbai. Suitable vehicle configurations support school trips, corporate employee transportation, destination weddings, religious associations, and organised multi-day outstation travel packages."
    },
    {
      name: "Luxury Mini Bus Rental Mumbai",
      description:
        "Enhance special group journeys with luxury mini bus rental enquiries across Mumbai. Discuss preferred reclining seats, air-conditioned interiors, cabin amenities, passenger comfort, luggage capacity, and available premium vehicle configurations for executive outings and destination celebrations."
    },
    {
      name: "Mini Bus Rental Price Mumbai",
      description:
        "Prepare your group transportation budget with customised mini bus rental price quotations in Mumbai. Estimated expenses depend on seating capacity, vehicle category, rental duration, journey distance, air-conditioning preferences, highway tolls, parking charges, and applicable driver allowances."
    },
    {
      name: "Mini Bus Per Day Rent Mumbai",
      description:
        "Full-day mini bus rentals provide convenient transportation for group picnics, corporate meetings, wedding functions, and educational excursions. Request daily rental quotations according to planned destinations, required booking hours, kilometre allowances, passenger capacity, and additional travel requirements."
    },
    {
      name: "Mini Bus Hire Charges Mumbai",
      description:
        "Review complete mini bus hire charges before confirming your Mumbai group transportation reservation. Understanding vehicle rental expenses, additional kilometre charges, waiting fees, overtime conditions, highway tolls, parking expenses, and driver allowances helps organise your travel budget."
    },
    {
      name: "Mini Bus Airport Transfer Mumbai",
      description:
        "Coordinate group airport arrivals and departures with dedicated mini bus transportation arrangements. Suitable vehicle configurations support international delegates, corporate employees, family groups, hotel transfers, luggage transportation, and convenient Mumbai Airport or Navi Mumbai International Airport connections."
    },
    {
      name: "Mini Bus Outstation Rental Mumbai",
      description:
        "Discover memorable destinations beyond Mumbai with customised mini bus outstation rental packages. Group transportation arrangements support coastal vacations, hill station holidays, religious pilgrimages, corporate excursions, educational tours, and extended interstate journeys across Maharashtra and neighbouring states."
    },
    {
      name: "Mini Bus One Way Booking Mumbai",
      description:
        "Reach your preferred group destination directly with one-way mini bus booking enquiries from Mumbai. Flexible transportation arrangements suit airport drops, wedding venue transfers, corporate events, institutional excursions, and groups planning extended stays without immediate return transportation."
    },
    {
      name: "Mini Bus Round Trip Rental Mumbai",
      description:
        "Organise complete onward and return group transportation with customised mini bus round-trip rentals from Mumbai. Personalised itineraries support family vacations, religious pilgrimages, corporate outings, educational excursions, intermediate sightseeing stops, and coordinated return schedules according to your plans."
    },
    {
      name: "Mini Bus Corporate Transport Mumbai",
      description:
        "Support organisational transportation requirements with customised mini bus corporate transport arrangements across Mumbai. DK Tours & Travels accommodates business conferences, corporate events, industrial visits, team-building outings, executive group transfers, and recurring employee transportation enquiries."
    },
    {
      name: "Mini Bus Employee Transportation Mumbai",
      description:
        "Coordinate daily staff transportation through suitable mini bus rental arrangements in Mumbai. Discuss employee pickup locations, office destinations, shift schedules, passenger capacity, route planning, and monthly transportation requirements for IT companies, manufacturing industries, and commercial establishments."
    },
    {
      name: "Mini Bus Wedding Rental Mumbai",
      description:
        "Make wedding guest transportation convenient with spacious mini bus rental arrangements across Mumbai. Customised packages support engagement ceremonies, reception transfers, destination weddings, family pickups, hotel connections, and coordinated journeys between residential locations and designated marriage venues."
    },
    {
      name: "Mini Bus Family Function Rental Mumbai",
      description:
        "Celebrate important family occasions without coordinating several separate vehicles by choosing mini bus transportation. Flexible rental arrangements support birthday celebrations, anniversaries, engagement ceremonies, family reunions, religious functions, and group transfers to resorts or banquet halls."
    },
    {
      name: "Mini Bus School Picnic Rental Mumbai",
      description:
        "Organise school picnic transportation through suitable mini bus rental enquiries in Mumbai. Discuss student capacity, accompanying teachers, applicable school transport regulations, vehicle permits, safety arrangements, designated pickup locations, and approved educational or recreational destinations before booking."
    },
    {
      name: "Mini Bus College Trip Rental Mumbai",
      description:
        "Make college excursions convenient with customised mini bus rental arrangements from Mumbai. Suitable group transportation supports industrial visits, educational tours, heritage excursions, recreational outings, institutional events, and extended interstate journeys according to approved schedules and passenger requirements."
    },
    {
      name: "Mini Bus Pilgrimage Tour Mumbai",
      description:
        "Travel together to sacred religious destinations with customised mini bus pilgrimage tour arrangements from Mumbai. Personalised itineraries support Ashtavinayak Darshan, Maharashtra Jyotirlinga tours, Shirdi, Pandharpur, Akkalkot, Ujjain, and other preferred spiritual destinations for organised devotional groups."
    },
    {
      name: "Mini Bus Sightseeing Rental Mumbai",
      description:
        "Explore Mumbai's famous landmarks, cultural attractions, sacred temples, and beautiful coastal surroundings with dedicated group sightseeing transportation. Plan visits to Gateway of India, Marine Drive, Juhu Beach, Siddhivinayak Temple, and other destinations according to vehicle access restrictions."
    },
    {
      name: "Mini Bus for Group Travel Mumbai",
      description:
        "Simplify shared travel arrangements by selecting suitable mini bus transportation for your entire group. Spacious vehicle configurations support friends' outings, corporate events, family vacations, religious associations, educational excursions, and customised long-distance transportation requirements from Mumbai."
    },
    {
      name: "Mini Bus Rental Near Me Mumbai",
      description:
        "Looking for nearby mini bus rental services in Mumbai? Request coordinated group pickup arrangements across Andheri, Borivali, Bandra, Dadar, Goregaon, Powai, Chembur, Mulund, Thane, Navi Mumbai, and surrounding locations according to confirmed vehicle availability."
    },
    {
      name: "Affordable Mini Bus Hire Mumbai",
      description:
        "Manage shared transportation expenses with affordable mini bus hire enquiries across Mumbai. Compare suitable seating capacities, AC and Non AC configurations, local rental packages, outstation quotations, and round-trip arrangements according to group requirements and preferred travel budgets."
    },
    {
      name: "Best Mini Bus Rental Service Mumbai",
      description:
        "Choosing the best mini bus rental service in Mumbai involves reviewing vehicle condition, passenger capacity, cabin comfort, applicable permits, driver arrangements, rental transparency, and booking convenience. DK Tours & Travels provides customised transportation enquiries for diverse group travel requirements."
    },
    {
      name: "Book Mini Bus Online Mumbai",
      description:
        "Prepare for your upcoming group journey through convenient online mini bus booking enquiries with DK Tours & Travels. Submit your pickup address, destination details, travel dates, passenger count, luggage requirements, and preferred seating configuration to receive customised quotations."
    }
  ],

  tableData: [
    ["Mini Bus on Rent in Mumbai"],
    ["Mumbai Mini Bus Rental"],
    ["Mini Bus Hire Mumbai"],
    ["Mini Bus Booking Mumbai"],
    ["Mini Bus Rental Service Mumbai"],
    ["Mini Bus Car Rental Mumbai"],
    ["Mini Bus Hire with Driver Mumbai"],
    ["AC Mini Bus Rental Mumbai"],
    ["Non AC Mini Bus Rental Mumbai"],
    ["20 Seater Mini Bus Mumbai"],
    ["25 Seater Mini Bus Mumbai"],
    ["27 Seater Mini Bus Mumbai"],
    ["30 Seater Mini Bus Mumbai"],
    ["32 Seater Mini Bus Mumbai"],
    ["35 Seater Mini Bus Mumbai"],
    ["40 Seater Mini Bus Mumbai"],
    ["Luxury Mini Bus Rental Mumbai"],
    ["Mini Bus Rental Price Mumbai"],
    ["Mini Bus Per Day Rent Mumbai"],
    ["Mini Bus Hire Charges Mumbai"],
    ["Mini Bus Airport Transfer Mumbai"],
    ["Mini Bus Outstation Rental Mumbai"],
    ["Mini Bus One Way Booking Mumbai"],
    ["Mini Bus Round Trip Rental Mumbai"],
    ["Mini Bus Corporate Transport Mumbai"],
    ["Mini Bus Employee Transportation Mumbai"],
    ["Mini Bus Wedding Rental Mumbai"],
    ["Mini Bus Family Function Rental Mumbai"],
    ["Mini Bus School Picnic Rental Mumbai"],
    ["Mini Bus College Trip Rental Mumbai"],
    ["Mini Bus Pilgrimage Tour Mumbai"],
    ["Mini Bus Sightseeing Rental Mumbai"],
    ["Mini Bus for Group Travel Mumbai"],
    ["Mini Bus Rental Near Me Mumbai"],
    ["Affordable Mini Bus Hire Mumbai"],
    ["Best Mini Bus Rental Service Mumbai"],
    ["Book Mini Bus Online Mumbai"]
  ],

  whychoose: [
    {
      WhyChooseheading: "Comfortable And Spacious Mini Bus On Rent In Mumbai",
      WhyChoosedescription:
        "DK Tours & Travels provides customised mini bus transportation arrangements for convenient shared journeys. Spacious vehicle configurations suit corporate employees, extended families, educational institutions, wedding guests, religious associations, and tourists requiring local or long-distance group transportation."
    },
    {
      WhyChooseheading: "Multiple 20 25 27 30 32 35 And 40 Seater Bus Rental Options",
      WhyChoosedescription:
        "Select suitable transportation according to your group's passenger count and luggage requirements. Explore 20, 25, 27, 30, 32, 35, and 40 seater mini bus or coach rental enquiries according to confirmed seating configurations and vehicle availability."
    },
    {
      WhyChooseheading: "Affordable Mini Bus Rental Price And Transparent Per Day Hire Charges",
      WhyChoosedescription:
        "Keep group transportation expenses organised with detailed rental quotations before confirming reservations. Review seating capacity, vehicle category, journey distance, rental duration, applicable kilometre allowances, highway tolls, parking expenses, and driver charges to select suitable transportation packages."
    },
    {
      WhyChooseheading: "Comfortable AC Non AC And Luxury Mini Bus Rental With Driver",
      WhyChoosedescription:
        "Different group journeys require different levels of passenger comfort and cabin facilities. Explore AC, Non AC, and luxury chauffeur-driven bus configurations according to your preferred seating arrangements, cabin amenities, luggage capacity, journey duration, and transportation budget."
    },
    {
      WhyChooseheading: "Dedicated Mini Bus Airport Transfers And Group Pickup Across Mumbai",
      WhyChoosedescription:
        "Coordinate group arrivals and departures with convenient advance airport transportation arrangements. Suitable bus rental packages support Mumbai Airport Terminal 1, Terminal 2, Navi Mumbai International Airport transfers, corporate delegate transportation, hotel connections, and designated residential pickups."
    },
    {
      WhyChooseheading: "Flexible Mini Bus Outstation One Way And Round Trip Rental Packages",
      WhyChoosedescription:
        "Plan your group itinerary according to preferred destinations and available travel duration. Explore direct one-way transfers, round-trip holidays, religious pilgrimages, coastal vacations, hill station excursions, and extended interstate journeys to Goa, Shirdi, Gujarat, and other destinations."
    },
    {
      WhyChooseheading: "Customised Mini Bus Rental For Corporate Wedding School And College Trips",
      WhyChoosedescription:
        "Make important group events and educational journeys convenient with customised bus transportation arrangements. DK Tours & Travels supports corporate employee outings, wedding guest transfers, family functions, school picnics, college excursions, industrial visits, and organised religious tours."
    },
    {
      WhyChooseheading: "Easy Online Mini Bus Booking And Convenient Group Transportation Assistance",
      WhyChoosedescription:
        "Organise your upcoming group journey through convenient advance booking assistance with DK Tours & Travels. Share your pickup location, destination details, travel dates, passenger count, and preferred vehicle configuration to receive suitable rental quotations and coordinated transportation arrangements."
    }
  ]
};

const faqData = [
  {
    question: "How does Mini Bus on Rent in Mumbai simplify large group transportation?",
    answer: "Pune Taxi Service offers mini bus rental options for educational excursions, corporate outings, wedding celebrations, pilgrimage tours, and family holidays.",
  },
  {
    question: "Which seating capacities can customers request for mini bus hire in Mumbai?",
    answer: "Depending on group strength, customers can enquire about 20, 25, 26, and 32-seater mini buses with suitable seating arrangements.",
  },
  {
    question: "Taking school students on an educational excursion outside Mumbai?",
    answer: "Mini bus rentals can accommodate educational trips to Nehru Science Centre, Imagicaa, Lonavala, historical forts, and other learning destinations.",
  },
  {
    question: "What determines the per-day mini bus rental charges in Mumbai?",
    answer: "Pricing depends on seating capacity, total kilometres, rental duration, air conditioning, driver allowances, tolls, and parking expenses.",
  },
  {
    question: "Can wedding organisers hire mini buses for guest transfers?",
    answer: "Dedicated mini bus transportation can accommodate guest pickups, hotel transfers, marriage ceremonies, reception functions, and destination weddings.",
  },
  {
    question: "Are air-conditioned mini buses suitable for extended summer holidays?",
    answer: "AC mini bus rental options provide comfortable group transportation during summer journeys. Confirm cooling facilities and vehicle features beforehand.",
  },
  {
    question: "Which outstation destinations are popular for mini bus trips from Mumbai?",
    answer: "Group itineraries may include Goa, Shirdi, Nashik, Kolhapur, Ganpatipule, Mahabaleshwar, Saputara, and Ashtavinayak temples.",
  },
  {
    question: "Could industrial companies arrange mini buses for staff transportation?",
    answer: "Corporate rental enquiries can accommodate employee commuting, factory visits, annual conferences, team outings, and scheduled industrial transportation.",
  },
  {
    question: "Does mini bus rental allow boarding from different Mumbai locations?",
    answer: "Group pickup arrangements can include Andheri, Borivali, Mulund, Dadar, Thane, Panvel, and other locations according to agreed itineraries.",
  },
  {
    question: "What details help secure a suitable mini bus reservation in Mumbai?",
    answer: "Provide your group strength, journey dates, boarding points, destination, and seating preference to Pune Taxi Service for customised quotations.",
  },
];

const testimonials = [
  {
    id: 1,
    name: "Mr. Ravindra Bhalerao",
    feedback: "Our annual corporate picnic involved 25 employees. The mini bus rental option helped simplify group transportation and resort transfer planning.",
    rating: 5,
  },
  {
    id: 2,
    name: "Mrs. Shubhangi Mhatre",
    feedback: "Managing relatives during our destination wedding required organised transportation. Pune Taxi Service explained suitable mini bus packages and multiple pickup arrangements.",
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
  "name": "Mini Bus on Rent in Mumbai",
  "image": "https://www.dktourstravels.com/assets/images/mini-bus-on-rent-in-mumbai.webp",
  "description": "Organize convenient group transportation with Mini Bus on Rent in Mumbai from DK Tours & Travels. Enquire about 20, 25, 27, 30, 32 and 35-seater mini buses for corporate events, school excursions, wedding functions and religious tours. Our comfortable passenger bus hire for corporate outings and group holiday packages offers professional drivers, flexible pickup arrangements and customized itineraries. Plan local sightseeing or outstation journeys to Pune, Nashik, Shirdi, Goa and other popular destinations.",
  "brand": {
    "@type": "Brand",
    "name": "DK Tours & Travels"
  },
  "aggregateRating": {
    "@type": "AggregateRating",
    "ratingValue": "4.8",
    "ratingCount": "17936"
  },
  "offers": {
    "@type": "Offer",
    "priceCurrency": "INR",
    "availability": "https://schema.org/InStock",
    "url": "https://www.dktourstravels.com/mini-bus-on-rent-in-mumbai"
  }
};




  return (
    <div>


<Helmet>
  <title>Mini Bus on Rent in Mumbai | Comfortable Passenger Bus Hire for Corporate Outings and Group Holiday Packages | +91 7498222026</title>

  <meta
    name="description"
    content="Book Mini Bus on Rent in Mumbai with DK Tours & Travels for corporate outings, wedding transportation, group picnics and outstation tours. Call +91 7498222026."
  />

  <meta
    name="keywords"
    content="Mini Bus on Rent in Mumbai, Mumbai Mini Bus Rental, Mini Bus Hire Mumbai, Mini Bus Booking Mumbai, Mini Bus Rental Service Mumbai, Mini Bus Hire with Driver Mumbai, AC Mini Bus Rental Mumbai, 20 Seater Mini Bus Mumbai, 25 Seater Mini Bus Mumbai, 32 Seater Mini Bus Mumbai, Outstation Mini Bus Rental Mumbai"
  />

  <link
    rel="canonical"
    href="https://www.dktourstravels.com/mini-bus-on-rent-in-mumbai"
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
              <img src='/images/keyword/53.jpg' alt='img' className='img-fluid' />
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

export default Minibusonrentinmumbai;