import BusRatesTable from './BusRatesTable';
import './smallkey.css';
import { Helmet } from 'react-helmet';
import FaqSection from './FAQKeyword';
import FleetHighway from './FleetHighway';
import ContactShowcase from './phoneToWhatsApp';
import TestimonialSectionKeyword from './TestimonialSectionKeyword';

function Outstationcabservice() {


const cardData = {
  keyword: "Outstation Cab Service Navi Mumbai",

  headingDescription:
    "Travel beyond the city with comfortable and affordable Outstation Cab Service Navi Mumbai from DK Tours & Travels. Whether heading to a hill station, pilgrimage destination, business meeting, or coastal resort, choose suitable chauffeur-driven transportation for your journey. Explore Swift Dzire, Hyundai Aura, Ertiga, Kia Carens, Innova Crysta, and Tempo Traveller rental options with doorstep pickups from Vashi, Nerul, Kharghar, Panvel, Belapur, and Airoli. Plan convenient journeys to Pune, Shirdi, Nashik, Lonavala, Goa, and other destinations with flexible one-way transfers, round-trip packages, transparent fare quotations, and easy online outstation cab booking assistance.",

  topPlaces: [
    {
      title: "Mahabaleshwar",
      description:
        "Enjoy a refreshing hill station vacation in Mahabaleshwar, surrounded by beautiful valleys, strawberry plantations, and scenic mountain viewpoints. Customised outstation cab packages accommodate Venna Lake, Mapro Garden, Arthur's Seat, Pratapgad Fort, and nearby Panchgani sightseeing."
    },
    {
      title: "Shirdi",
      description:
        "Seek divine blessings at Shri Sai Baba Samadhi Mandir with comfortable outstation cab transportation from Navi Mumbai. Flexible pilgrimage itineraries accommodate Dwarkamai, Gurusthan, Sai Baba Chavadi, and optional Shani Shingnapur visits for families and senior citizens."
    },
    {
      title: "Lonavala",
      description:
        "Discover Lonavala's scenic mountain landscapes, historical caves, refreshing waterfalls, and peaceful lakes. Private outstation cab arrangements accommodate Tiger Point, Karla Caves, Bhushi Dam, Pawna Lake, and nearby Khandala attractions for weekend holidays and family picnics."
    },
    {
      title: "Nashik",
      description:
        "Explore Nashik's spiritual heritage, picturesque vineyards, historical monuments, and prominent industrial destinations. Comfortable outstation transportation accommodates Trimbakeshwar Jyotirlinga Temple, Panchavati, Ramkund, Pandavleni Caves, and corporate appointments across Satpur and Ambad MIDC."
    },
    {
      title: "Pune",
      description:
        "Connect Navi Mumbai with Pune's prominent technology parks, educational institutions, industrial establishments, and residential neighbourhoods. Flexible outstation cab packages accommodate Hinjewadi, Kharadi, Hadapsar, Baner, Viman Nagar, and destinations across Pune and Pimpri Chinchwad."
    },
    {
      title: "Ganpatipule",
      description:
        "Experience Ganpatipule's peaceful beaches, sacred Ganpati Temple, and picturesque Konkan coastline with comfortable outstation transportation. Personalised holiday itineraries accommodate family vacations, religious visits, beachside accommodation, Ratnagiri sightseeing, and scenic coastal road journeys."
    },
    {
      title: "Bhimashankar",
      description:
        "Embark on a sacred pilgrimage to Bhimashankar Jyotirlinga Temple, nestled within the beautiful Sahyadri mountains. Suitable outstation cab arrangements accommodate family devotees, senior citizens, religious travellers, and visitors exploring the region's natural beauty."
    },
    {
      title: "Goa",
      description:
        "Plan a memorable coastal holiday in Goa with flexible multi-day outstation cab transportation. Explore Calangute Beach, Baga Beach, Fort Aguada, historical churches, South Goa resorts, and other popular attractions through customised family sightseeing itineraries."
    },
    {
      title: "Chhatrapati Sambhajinagar",
      description:
        "Discover Maharashtra's extraordinary cultural and religious heritage in Chhatrapati Sambhajinagar. Outstation cab packages accommodate Ellora Caves, Grishneshwar Jyotirlinga Temple, Bibi Ka Maqbara, Daulatabad Fort, and optional extended sightseeing excursions to the renowned Ajanta Caves."
    },
    {
      title: "Statue of Unity",
      description:
        "Explore Gujarat's magnificent Statue of Unity with comfortable interstate cab transportation from Navi Mumbai. Customised travel packages accommodate the Valley of Flowers, Sardar Sarovar Dam viewpoints, family sightseeing, educational excursions, and coordinated return journeys."
    }
  ],

  services: [
    {
      name: "Cab Hire in Navi Mumbai",
      description:
        "DK Tours & Travels offers convenient cab hire arrangements in Navi Mumbai for airport transfers, business appointments, family holidays, and outstation journeys. Choose suitable chauffeur-driven vehicles according to passenger count, luggage requirements, destination distance, and transportation budget."
    },
    {
      name: "Outstation Cab Service Navi Mumbai",
      description:
        "Experience comfortable intercity transportation with outstation cab services connecting Navi Mumbai to popular destinations across Maharashtra and neighbouring states. Flexible rental packages accommodate religious pilgrimages, corporate visits, coastal vacations, hill station holidays, and extended sightseeing journeys."
    },
    {
      name: "Navi Mumbai Outstation Taxi",
      description:
        "Choose dedicated Navi Mumbai outstation taxi transportation for convenient journeys beyond the city. Suitable sedan and MPV rental arrangements accommodate individual travellers, couples, family passengers, corporate professionals, and senior citizens planning short or extended road trips."
    },
    {
      name: "Outstation Taxi Service from Navi Mumbai",
      description:
        "Travel to your preferred destination with chauffeur-driven outstation taxi services from Navi Mumbai. Personalised transportation packages accommodate doorstep pickups, scheduled departure timings, multiple destination visits, overnight accommodation stops, and coordinated return journeys according to your itinerary."
    },
    {
      name: "Book Outstation Cab Navi Mumbai",
      description:
        "Reserve your preferred outstation cab before your scheduled departure with DK Tours & Travels. Share your pickup address, destination details, travel dates, passenger count, preferred vehicle category, and return requirements to receive suitable transportation quotations."
    },
    {
      name: "Best Outstation Cab Service Navi Mumbai",
      description:
        "Selecting the best outstation cab service involves reviewing vehicle condition, passenger comfort, driver arrangements, itinerary flexibility, and fare transparency. Compare suitable rental packages according to your travel duration, destination preferences, passenger requirements, and expected transportation budget."
    },
    {
      name: "AC Outstation Cab Navi Mumbai",
      description:
        "Enjoy air-conditioned cabin comfort during extended road journeys with AC outstation cab rental arrangements. Explore Swift Dzire, Hyundai Aura, Ertiga, Kia Carens, and Innova Crysta transportation for summer holidays, corporate journeys, family vacations, and religious pilgrimages."
    },
    {
      name: "Private Outstation Taxi Navi Mumbai",
      description:
        "Experience greater travel flexibility with dedicated private outstation taxi transportation from Navi Mumbai. Travel with family members, colleagues, or friends while coordinating preferred departure schedules, sightseeing destinations, meal stops, rest breaks, and overnight accommodation requirements."
    },
    {
      name: "Affordable Outstation Cab Navi Mumbai",
      description:
        "Manage your long-distance transportation expenses with affordable outstation cab rental enquiries from Navi Mumbai. Compare economical sedan and MPV rental options according to passenger count, destination distance, travel duration, sightseeing preferences, and applicable additional charges."
    },
    {
      name: "Reliable Outstation Taxi from Navi Mumbai",
      description:
        "Prepare for a well-organised outstation journey by confirming vehicle availability, driver arrangements, pickup schedules, destination addresses, and rental conditions beforehand. DK Tours & Travels assists passengers with advance reservations, itinerary coordination, and detailed transportation quotations."
    },
    {
      name: "24x7 Outstation Cab Service Navi Mumbai",
      description:
        "Passengers requiring outstation transportation at different hours can submit advance cab booking enquiries with DK Tours & Travels. Confirm suitable vehicle and driver availability for early morning departures, late-night airport connections, overnight journeys, and scheduled long-distance travel."
    },
    {
      name: "Outstation Cab Navi Mumbai Fare",
      description:
        "Understand your expected outstation cab fare before confirming transportation reservations. Rental expenses depend on vehicle category, total journey distance, booking duration, minimum kilometre conditions, sightseeing requirements, highway tolls, parking charges, and applicable driver allowances."
    },
    {
      name: "Navi Mumbai Outstation Taxi Charges",
      description:
        "Request detailed Navi Mumbai outstation taxi charge quotations according to your planned journey. Review applicable kilometre rates, rental duration, destination visits, night travel charges, highway tolls, parking expenses, and additional allowances before selecting your transportation package."
    },
    {
      name: "Cheapest Outstation Cab in Navi Mumbai",
      description:
        "Compare complete outstation cab rental quotations to identify economical transportation options in Navi Mumbai. Consider vehicle category, passenger seating, journey distance, booking duration, package inclusions, and additional expenses rather than comparing per-kilometre rates alone."
    },
    {
      name: "Outstation Cab Booking Navi Mumbai",
      description:
        "Organise your upcoming intercity journey through convenient outstation cab booking assistance with DK Tours & Travels. Provide your departure date, pickup location, destination address, passenger details, preferred vehicle, sightseeing requirements, and expected return schedule before confirming reservations."
    },
    {
      name: "Navi Mumbai Outstation Cab Price",
      description:
        "Plan your transportation budget with personalised Navi Mumbai outstation cab price quotations. Estimated rental expenses depend on vehicle selection, total travel distance, booking duration, overnight requirements, sightseeing preferences, highway tolls, parking charges, and applicable driver allowances."
    },
    {
      name: "Innova Crysta Outstation Cab Navi Mumbai",
      description:
        "Experience premium cabin comfort and spacious passenger seating with Toyota Innova Crysta outstation cab rental arrangements. This versatile MPV is suitable for family holidays, executive transportation, senior citizen journeys, religious pilgrimages, and extended interstate road trips."
    },
    {
      name: "Ertiga Outstation Cab Navi Mumbai",
      description:
        "Balance passenger comfort and transportation expenses with Maruti Suzuki Ertiga outstation cab rentals from Navi Mumbai. Its practical cabin configuration accommodates small family groups, religious devotees, corporate travellers, and passengers planning economical multi-day sightseeing journeys."
    },
    {
      name: "Swift Dzire Outstation Taxi Navi Mumbai",
      description:
        "Choose Maruti Suzuki Swift Dzire for economical outstation taxi transportation from Navi Mumbai. Its compact sedan configuration and air-conditioned interiors make it suitable for individual passengers, couples, corporate professionals, and small families planning comfortable intercity journeys."
    },
    {
      name: "Sedan Outstation Cab Navi Mumbai",
      description:
        "Explore budget-friendly sedan outstation cab rental options for convenient long-distance transportation. Swift Dzire, Hyundai Aura, Toyota Etios, and Honda Amaze booking enquiries accommodate individual travellers, couples, business professionals, and small families according to passenger and luggage requirements."
    },
    {
      name: "SUV Outstation Taxi Navi Mumbai",
      description:
        "Passengers requiring additional cabin space can explore suitable SUV and MPV outstation taxi rental options from Navi Mumbai. Flexible arrangements accommodate family groups, corporate executives, senior citizens, and travellers carrying additional luggage during extended road journeys."
    },
    {
      name: "Navi Mumbai to Pune Outstation Cab",
      description:
        "Connect Navi Mumbai with Pune through convenient chauffeur-driven outstation cab transportation. Flexible one-way and round-trip rental packages accommodate corporate appointments, airport transfers, family visits, educational journeys, and destination drops across Pune and Pimpri Chinchwad."
    },
    {
      name: "Navi Mumbai to Mumbai Outstation Taxi",
      description:
        "Arrange dedicated intercity taxi transportation from Navi Mumbai to Mumbai for business meetings, airport connections, medical appointments, family visits, and sightseeing. Convenient destination drops accommodate Andheri, Bandra, Dadar, Borivali, Powai, and surrounding Mumbai locations."
    },
    {
      name: "Navi Mumbai to Shirdi Cab",
      description:
        "Plan a peaceful Sai Baba Darshan journey with comfortable Navi Mumbai to Shirdi cab transportation. Customised pilgrimage packages accommodate Shri Sai Baba Samadhi Mandir, Dwarkamai, Gurusthan, Sai Baba Chavadi, and optional visits to Shani Shingnapur."
    },
    {
      name: "Navi Mumbai to Nashik Outstation Cab",
      description:
        "Travel conveniently to Nashik for religious pilgrimages, corporate appointments, family visits, and sightseeing holidays. Flexible outstation cab packages accommodate Trimbakeshwar Jyotirlinga Temple, Panchavati, Ramkund, Nashik Road, Satpur MIDC, Ambad MIDC, and surrounding destinations."
    },
    {
      name: "Navi Mumbai to Lonavala Outstation Taxi",
      description:
        "Enjoy a refreshing weekend getaway with Navi Mumbai to Lonavala outstation taxi transportation. Personalised sightseeing packages accommodate Tiger Point, Karla Caves, Bhushi Dam, Lonavala Lake, Pawna Lake, and nearby Khandala attractions according to seasonal conditions."
    },
    {
      name: "One Way Outstation Cab Navi Mumbai",
      description:
        "Arrange direct one-way outstation cab transportation from Navi Mumbai to your preferred destination. Suitable rental packages accommodate residential drops, hotel transfers, business visits, airport connections, extended family stays, and passengers who do not require immediate return transportation."
    },
    {
      name: "Round Trip Outstation Taxi Navi Mumbai",
      description:
        "Organise your complete travel itinerary with flexible round-trip outstation taxi transportation from Navi Mumbai. Customised rental packages accommodate destination visits, local sightseeing, scheduled rest breaks, overnight accommodation stops, and coordinated return transportation to your agreed pickup location."
    },
    {
      name: "Family Outstation Cab Navi Mumbai",
      description:
        "Enjoy memorable family vacations with comfortable outstation cab transportation from Navi Mumbai. Spacious Ertiga, Kia Carens, Innova Crysta, and Tempo Traveller rental enquiries accommodate children, senior citizens, family groups, holiday luggage, and personalised multi-day sightseeing itineraries."
    },
    {
      name: "Corporate Outstation Taxi Navi Mumbai",
      description:
        "Organise professional transportation for corporate meetings, industrial visits, business conferences, and executive appointments with dedicated outstation taxi arrangements. Flexible rental packages accommodate business travellers visiting Pune, Nashik, Surat, Ahmedabad, and surrounding industrial or commercial destinations."
    },
    {
      name: "Doorstep Pickup Outstation Cab Navi Mumbai",
      description:
        "Begin your outstation journey with convenient doorstep cab pickup arrangements from Vashi, Nerul, Kharghar, Panvel, Belapur, Airoli, Ghansoli, and surrounding Navi Mumbai locations. Advance reservations help coordinate departure schedules, vehicle selection, destination visits, and passenger requirements."
    }
  ],

  tableData: [
    ["Cab Hire in Navi Mumbai"],
    ["Outstation Cab Service Navi Mumbai"],
    ["Navi Mumbai Outstation Taxi"],
    ["Outstation Taxi Service from Navi Mumbai"],
    ["Book Outstation Cab Navi Mumbai"],
    ["Best Outstation Cab Service Navi Mumbai"],
    ["AC Outstation Cab Navi Mumbai"],
    ["Private Outstation Taxi Navi Mumbai"],
    ["Affordable Outstation Cab Navi Mumbai"],
    ["Reliable Outstation Taxi from Navi Mumbai"],
    ["24x7 Outstation Cab Service Navi Mumbai"],
    ["Outstation Cab Navi Mumbai Fare"],
    ["Navi Mumbai Outstation Taxi Charges"],
    ["Cheapest Outstation Cab in Navi Mumbai"],
    ["Outstation Cab Booking Navi Mumbai"],
    ["Navi Mumbai Outstation Cab Price"],
    ["Innova Crysta Outstation Cab Navi Mumbai"],
    ["Ertiga Outstation Cab Navi Mumbai"],
    ["Swift Dzire Outstation Taxi Navi Mumbai"],
    ["Sedan Outstation Cab Navi Mumbai"],
    ["SUV Outstation Taxi Navi Mumbai"],
    ["Navi Mumbai to Pune Outstation Cab"],
    ["Navi Mumbai to Mumbai Outstation Taxi"],
    ["Navi Mumbai to Shirdi Cab"],
    ["Navi Mumbai to Nashik Outstation Cab"],
    ["Navi Mumbai to Lonavala Outstation Taxi"],
    ["One Way Outstation Cab Navi Mumbai"],
    ["Round Trip Outstation Taxi Navi Mumbai"],
    ["Family Outstation Cab Navi Mumbai"],
    ["Corporate Outstation Taxi Navi Mumbai"],
    ["Doorstep Pickup Outstation Cab Navi Mumbai"]
  ],

  whychoose: [
    {
      WhyChooseheading: "Comfortable And Affordable Outstation Cab Service In Navi Mumbai",
      WhyChoosedescription:
        "DK Tours & Travels helps passengers organise comfortable outstation transportation for personal and professional journeys. Flexible rental packages accommodate family holidays, corporate appointments, religious pilgrimages, weekend getaways, and extended interstate travel according to individual transportation requirements."
    },
    {
      WhyChooseheading: "Convenient Doorstep Outstation Cab Pickup Across Navi Mumbai",
      WhyChoosedescription:
        "Start your journey directly from Vashi, Nerul, Kharghar, Panvel, Belapur, Airoli, Ghansoli, and surrounding neighbourhoods. Advance cab reservations help coordinate preferred departure schedules, residential pickups, corporate office transfers, passenger requirements, and convenient destination drops."
    },
    {
      WhyChooseheading: "Multiple AC Sedan SUV Ertiga Kia Carens And Innova Crysta Rental Options",
      WhyChoosedescription:
        "Choose a vehicle that suits your passenger count, luggage capacity, and journey duration. Explore economical Swift Dzire and Hyundai Aura sedans, spacious Ertiga and Kia Carens vehicles, premium Innova Crysta, and Tempo Traveller rental options."
    },
    {
      WhyChooseheading: "Transparent Outstation Cab Fare And Affordable Taxi Charges In Navi Mumbai",
      WhyChoosedescription:
        "Understand your expected transportation expenses through detailed outstation cab quotations before confirming reservations. Review vehicle category, journey distance, booking duration, minimum kilometre conditions, highway tolls, parking expenses, and applicable driver allowances according to your itinerary."
    },
    {
      WhyChooseheading: "Flexible One Way And Round Trip Outstation Cab Packages",
      WhyChoosedescription:
        "Select transportation packages that complement your destination requirements and available travel time. Explore direct one-way transfers, same-day return journeys, weekend holidays, extended outstation vacations, multi-day pilgrimage tours, and coordinated return transportation according to agreed rental conditions."
    },
    {
      WhyChooseheading: "Customised Outstation Cab Packages For Popular Tourist And Pilgrimage Destinations",
      WhyChoosedescription:
        "Explore Pune, Shirdi, Nashik, Lonavala, Mahabaleshwar, Goa, Bhimashankar, and other popular destinations with customised outstation transportation. Flexible itineraries accommodate local sightseeing, religious visits, resort transfers, scheduled rest breaks, and comfortable long-distance journeys across Maharashtra and neighbouring states."
    },
    {
      WhyChooseheading: "Dedicated Private Outstation Taxi For Family Holidays And Corporate Travel",
      WhyChoosedescription:
        "Organise memorable family vacations, corporate meetings, industrial visits, religious journeys, and special occasions with dedicated private cab transportation. Personalised rental arrangements accommodate passenger seating, luggage requirements, preferred departure schedules, multiple destination visits, and flexible travel itineraries."
    },
    {
      WhyChooseheading: "Easy Online Outstation Cab Booking In Navi Mumbai And Advance Reservations",
      WhyChoosedescription:
        "Reserve your preferred outstation transportation through convenient online booking assistance with DK Tours & Travels. Share your pickup address, destination details, travel dates, passenger count, preferred vehicle, and return requirements to receive personalised transportation quotations."
    }
  ]
};


const faqData = [
  {
    question: "Where can I find a dependable Outstation Cab Service in Navi Mumbai?",
    answer: "Pune Taxi Service offers outstation cab booking options for family vacations, religious tours, corporate travel, and interstate journeys.",
  },
  {
    question: "Which holiday destinations can travellers explore from Navi Mumbai?",
    answer: "Explore popular destinations such as Malshej Ghat, Saputara, Dapoli, Tarkarli, Mahabaleshwar, Goa, and Igatpuri with private transportation.",
  },
  {
    question: "Does outstation taxi booking include interstate transportation?",
    answer: "Interstate cab rental enquiries cover Gujarat, Karnataka, Madhya Pradesh, Rajasthan, Telangana, and other destinations across India.",
  },
  {
    question: "Can passengers schedule multiple destination stops during an outstation journey?",
    answer: "Customised travel packages can accommodate sightseeing stops, temple visits, business appointments, and overnight stays along the selected route.",
  },
  {
    question: "Which cab category is preferable for long-distance group travel?",
    answer: "Innova Crysta, Ertiga, Tempo Traveller, and Force Urbania are suitable options for extended journeys with different passenger capacities.",
  },
  {
    question: "Travelling outside Navi Mumbai without requiring return transportation?",
    answer: "One-way outstation cab enquiries accommodate direct destination drops without requiring passengers to reserve a return journey.",
  },
  {
    question: "How are additional kilometres calculated during outstation trips?",
    answer: "Extra kilometre charges depend on the agreed rental package, vehicle category, actual distance travelled, and applicable booking conditions.",
  },
  {
    question: "Is private outstation transportation suitable for corporate industrial visits?",
    answer: "Business travellers can request dedicated cabs for industrial visits to Chakan, Ranjangaon, Vapi, Silvassa, and other commercial hubs.",
  },
  {
    question: "From which Navi Mumbai neighbourhoods can outstation journeys begin?",
    answer: "Doorstep pickup enquiries include Dronagiri, Ulwe, Taloja, Kharghar, Sanpada, Koparkhairane, Ghansoli, and New Panvel.",
  },
  {
    question: "What should travellers finalise before reserving an outstation taxi?",
    answer: "Confirm your itinerary, vehicle preference, passenger count, rental quotation, and fare inclusions with Pune Taxi Service before departure.",
  },
];

const testimonials = [
  {
    id: 1,
    name: "Mr. Shashank Gawande",
    feedback: "A customised road trip covering Dapoli and Harihareshwar suited our holiday plans. The outstation rental options matched our requirements.",
    rating: 5,
  },
  {
    id: 2,
    name: "Mrs. Neha Tandel",
    feedback: "Several business appointments in Gujarat required dedicated transportation. Pune Taxi Service explained flexible travel packages and suitable sedan options.",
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
  "name": "Outstation Cab Service Navi Mumbai",
  "image": "https://www.dktourstravels.com/assets/images/outstation-cab-service-navi-mumbai.webp",
  "description": "Explore destinations beyond the city with Outstation Cab Service Navi Mumbai from DK Tours & Travels. Our affordable intercity taxi rental packages for business travel and extended family vacations feature Swift Dzire, Ertiga, Toyota Rumion, Kia Carens and Innova Crysta. Travel comfortably to Pune, Goa, Nashik, Shirdi, Surat and Mahabaleshwar. Choose air-conditioned vehicles, professional drivers, doorstep pickups and flexible one-way or round-trip booking options across Navi Mumbai.",
  "brand": {
    "@type": "Brand",
    "name": "DK Tours & Travels"
  },
  "aggregateRating": {
    "@type": "AggregateRating",
    "ratingValue": "4.8",
    "ratingCount": "20968"
  },
  "offers": {
    "@type": "Offer",
    "priceCurrency": "INR",
    "availability": "https://schema.org/InStock",
    "url": "https://www.dktourstravels.com/outstation-cab-service-navi-mumbai"
  }
};






  return (
    <div>


<Helmet>
  <title>Outstation Cab Service Navi Mumbai | Affordable Intercity Taxi Rental Packages for Business Travel and Extended Family Vacations | +91 7498222026</title>

  <meta
    name="description"
    content="Book Outstation Cab Service Navi Mumbai with DK Tours & Travels for affordable intercity taxi rentals, business travel and family vacations. Call +91 7498222026."
  />

  <meta
    name="keywords"
    content="Outstation Cab Service Navi Mumbai, Cab Hire in Navi Mumbai, Navi Mumbai Outstation Taxi, Outstation Taxi Service From Navi Mumbai, Book Outstation Cab Navi Mumbai, Best Outstation Cab Service Navi Mumbai, AC Outstation Cab Navi Mumbai, Affordable Intercity Taxi Rental"
  />

  <link
    rel="canonical"
    href="https://www.dktourstravels.com/outstation-cab-service-navi-mumbai"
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
              <img src='/images/keyword/104.jpg' alt='img' className='img-fluid' />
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

export default Outstationcabservice;