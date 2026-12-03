import BusRatesTable from './BusRatesTable';
import './smallkey.css';
import { Helmet } from 'react-helmet';
import FaqSection from './FAQKeyword';
import FleetHighway from './FleetHighway';
import ContactShowcase from './phoneToWhatsApp';
import TestimonialSectionKeyword from './TestimonialSectionKeyword';

function Mumbaitoayodhyacab() {




const cardData = {
  keyword: "Mumbai to Ayodhya Cab",

  headingDescription:
    "Begin a memorable spiritual journey to the sacred birthplace of Lord Shri Ram with Mumbai to Ayodhya Cab services from DK Tours & Travels. Experience the divine atmosphere of Shri Ram Janmabhoomi Mandir, Hanuman Garhi, Kanak Bhawan, and the holy Saryu River through personalised pilgrimage transportation. Choose from Swift Dzire, Toyota Etios, Ertiga, Kia Carens, Innova Crysta, and other available vehicles for comfortable interstate travel. Our flexible one-way and round-trip cab packages accommodate family devotees, senior citizens, and religious groups with convenient doorstep pickups, transparent rental quotations, customised sightseeing itineraries, and online taxi booking assistance across Mumbai, Navi Mumbai, and Thane.",

  topPlaces: [
    {
      title: "Shri Ram Janmabhoomi Mandir",
      description:
        "Experience the divine atmosphere of Shri Ram Janmabhoomi Mandir, one of India's most revered pilgrimage destinations. Dedicated cab transportation supports family devotees, senior citizens, and religious groups planning meaningful spiritual journeys to the sacred birthplace of Lord Shri Ram."
    },
    {
      title: "Hanuman Garhi",
      description:
        "Seek blessings at the renowned Hanuman Garhi Temple, dedicated to Lord Hanuman and situated in the heart of Ayodhya. Include this significant spiritual destination in your pilgrimage itinerary alongside Ram Mandir and other nearby religious attractions."
    },
    {
      title: "Kanak Bhawan",
      description:
        "Admire the beautiful architecture and peaceful spiritual surroundings of Kanak Bhawan, dedicated to Lord Shri Ram and Goddess Sita. This revered temple offers devotees a meaningful religious experience during customised Ayodhya sightseeing and family pilgrimage journeys."
    },
    {
      title: "Saryu River",
      description:
        "Discover the sacred significance of the Saryu River, where devotees gather for religious rituals, spiritual ceremonies, and evening aarti. Personalised pilgrimage transportation allows families to include accessible river ghats in their Ayodhya sightseeing and devotional itineraries."
    },
    {
      title: "Ram Ki Paidi",
      description:
        "Explore the picturesque ghats of Ram Ki Paidi along the sacred Saryu River. Known for its religious importance and beautiful festive illuminations, this destination offers visitors a peaceful spiritual experience during their extended Ayodhya pilgrimage tour."
    },
    {
      title: "Dashrath Mahal",
      description:
        "Discover the religious heritage of Dashrath Mahal, traditionally associated with King Dashrath and Lord Shri Ram's childhood. Its colourful entrance, devotional atmosphere, and historical significance make it an important attraction for families exploring Ayodhya's sacred landmarks."
    },
    {
      title: "Nageshwarnath Temple",
      description:
        "Visit the ancient Nageshwarnath Temple, dedicated to Lord Shiva and traditionally associated with Kush, the son of Lord Shri Ram. Devotees can include this sacred destination alongside Saryu River ghats and other prominent Ayodhya pilgrimage attractions."
    },
    {
      title: "Guptar Ghat",
      description:
        "Experience the peaceful riverside surroundings of Guptar Ghat, a sacred destination associated with Lord Shri Ram's departure from earthly life in religious tradition. Comfortable transportation arrangements support family devotees and visitors exploring Ayodhya's spiritual heritage."
    },
    {
      title: "Mani Parvat",
      description:
        "Explore Mani Parvat, a religiously significant hill associated with traditional Ramayana legends. Visitors can appreciate its spiritual surroundings and elevated views while including this destination in a personalised sightseeing itinerary covering Ayodhya's historical and devotional attractions."
    },
    {
      title: "Bharat Kund",
      description:
        "Discover Bharat Kund in Nandigram, traditionally associated with Bharat's devotion to Lord Shri Ram during his exile. This peaceful pilgrimage destination near Ayodhya can be included in extended religious tour packages according to available travel time."
    }
  ],

  services: [
    {
      name: "Mumbai to Ayodhya Cab",
      description:
        "DK Tours & Travels offers customised Mumbai to Ayodhya cab transportation for devotees visiting Shri Ram Janmabhoomi Mandir. Select suitable vehicle categories according to passenger count, luggage requirements, preferred departure schedules, and planned pilgrimage duration."
    },
    {
      name: "Mumbai to Ayodhya Taxi",
      description:
        "Travel comfortably from Maharashtra to Uttar Pradesh with dedicated chauffeur-driven taxi arrangements. Personalised transportation packages accommodate family devotees, senior citizens, individual passengers, and religious groups seeking convenient road journeys to Ayodhya's sacred pilgrimage destinations."
    },
    {
      name: "Mumbai to Ayodhya Cab Fare",
      description:
        "Prepare your spiritual journey budget by requesting detailed Mumbai to Ayodhya cab fare quotations. Estimated transportation expenses depend on vehicle category, journey distance, rental duration, highway tolls, parking expenses, interstate charges, and applicable driver allowances."
    },
    {
      name: "Mumbai to Ayodhya Taxi Fare",
      description:
        "Compare suitable taxi fare quotations before confirming your Ayodhya pilgrimage transportation. Explore economical sedan rentals, spacious family vehicles, one-way transfers, and customised round-trip packages according to passenger requirements, travel duration, and preferred transportation budgets."
    },
    {
      name: "Mumbai to Ayodhya Car Rental",
      description:
        "Enjoy flexible transportation throughout your spiritual journey with Mumbai to Ayodhya car rental arrangements. Suitable chauffeur-driven packages support temple visits, family pilgrimages, religious ceremonies, overnight halts, and personalised sightseeing itineraries across Ayodhya and nearby destinations."
    },
    {
      name: "Mumbai to Ayodhya Cab Booking",
      description:
        "Reserve suitable transportation for your upcoming Ram Mandir pilgrimage through convenient cab booking assistance. Share your Mumbai pickup address, travel dates, passenger count, destination details, and preferred vehicle category with DK Tours & Travels for customised quotations."
    },
    {
      name: "Mumbai to Ayodhya Taxi Service",
      description:
        "Make your long-distance devotional journey convenient with personalised Mumbai to Ayodhya taxi services. Dedicated vehicle arrangements support family devotees, senior citizens, spiritual travellers, and organised religious groups visiting prominent temples and pilgrimage attractions across Ayodhya."
    },
    {
      name: "Mumbai to Ayodhya One Way Cab",
      description:
        "Reach Ayodhya directly with customised one-way cab transportation from Mumbai. Suitable rental packages accommodate devotees planning extended religious stays, family visits, spiritual retreats, and passengers requiring destination transfers without reserving immediate return transportation."
    },
    {
      name: "Mumbai to Ayodhya One Way Taxi",
      description:
        "Choose dedicated one-way taxi arrangements for a direct interstate journey to Ayodhya. Flexible pickup schedules support individual devotees, family passengers, senior citizens, and spiritual travellers requiring convenient transportation according to confirmed route and vehicle availability."
    },
    {
      name: "Mumbai to Ayodhya Round Trip Cab",
      description:
        "Organise your complete pilgrimage transportation with Mumbai to Ayodhya round-trip cab packages. Customised itineraries accommodate Ram Mandir darshan, local temple visits, intermediate sightseeing stops, overnight halts, convenient rest breaks, and coordinated return journeys to Mumbai."
    },
    {
      name: "Mumbai to Ayodhya Return Taxi Fare",
      description:
        "Estimate complete onward and return transportation expenses through customised Ayodhya return taxi fare quotations. Rental estimates consider total journey distance, vehicle category, booking duration, applicable kilometre allowances, highway tolls, parking expenses, and overnight driver charges."
    },
    {
      name: "Mumbai to Ayodhya Car Hire",
      description:
        "Hire a suitable chauffeur-driven vehicle for your extended religious journey from Mumbai to Ayodhya. Explore economical sedans, spacious MPVs, premium vehicles, and customised car hire arrangements according to passenger requirements, luggage capacity, and pilgrimage schedules."
    },
    {
      name: "Mumbai to Ayodhya Cab Price",
      description:
        "Request personalised cab price quotations based on your preferred vehicle and Ayodhya travel itinerary. Compare suitable transportation packages according to passenger count, journey distance, rental duration, cabin comfort, overnight halt requirements, and additional travel expenses."
    },
    {
      name: "Mumbai to Ayodhya Taxi Charges",
      description:
        "Understand complete taxi charges before finalising your Mumbai to Ayodhya reservation. Review vehicle hire expenses, minimum kilometre allowances, additional distance charges, highway tolls, parking fees, interstate expenses, and applicable driver allowances for your pilgrimage."
    },
    {
      name: "Mumbai Airport to Ayodhya Cab",
      description:
        "Continue your spiritual journey directly from Mumbai Airport with prearranged cab transportation to Ayodhya. Suitable rental packages support domestic and international passengers, family devotees, religious groups, and individual travellers requiring convenient long-distance airport connections."
    },
    {
      name: "Mumbai Airport to Ayodhya Taxi",
      description:
        "Arrange dedicated taxi transportation from Mumbai Airport to Ayodhya according to your flight arrival schedule. Confirm terminal details, passenger count, luggage requirements, preferred vehicle category, and destination address for suitable interstate pilgrimage transportation arrangements."
    },
    {
      name: "Navi Mumbai to Ayodhya Cab",
      description:
        "Begin your devotional journey from Vashi, Nerul, Kharghar, Belapur, Panvel, Airoli, Ghansoli, and surrounding Navi Mumbai locations. Flexible cab rental arrangements support family devotees, senior citizens, and religious groups requiring convenient doorstep pickup transportation."
    },
    {
      name: "Thane to Ayodhya Taxi",
      description:
        "Experience comfortable road transportation from Thane to Ayodhya with customised chauffeur-driven taxi arrangements. Request convenient pickups across Ghodbunder Road, Majiwada, Manpada, Kalwa, Wagle Estate, and surrounding residential locations according to your preferred pilgrimage schedule."
    },
    {
      name: "Mumbai to Ayodhya Outstation Cab",
      description:
        "Discover convenient interstate pilgrimage transportation with Mumbai to Ayodhya outstation cab rental packages. Personalised travel arrangements support Ram Mandir darshan, family religious journeys, spiritual ceremonies, local temple sightseeing, and extended visits to nearby pilgrimage destinations."
    },
    {
      name: "Mumbai to Ayodhya Private Taxi",
      description:
        "Experience the flexibility of dedicated private transportation throughout your Ayodhya pilgrimage. Customise departure schedules, intermediate religious stops, meal breaks, overnight halts, and destination drops without sharing your vehicle with unrelated passengers during the journey."
    },
    {
      name: "Mumbai to Ayodhya Innova Cab",
      description:
        "Choose Toyota Innova cab transportation for comfortable family pilgrimages between Mumbai and Ayodhya. Spacious passenger seating and practical cabin arrangements suit senior citizens, religious devotees, family groups, and passengers requiring convenient transportation during extended interstate journeys."
    },
    {
      name: "Mumbai to Ayodhya Innova Crysta Cab",
      description:
        "Enhance your spiritual road journey with Toyota Innova Crysta rental enquiries from Mumbai. Comfortable interiors, versatile passenger seating, and suitable luggage arrangements make this premium MPV a practical choice for family pilgrimages and extended religious tours."
    },
    {
      name: "Mumbai to Ayodhya Ertiga Cab",
      description:
        "Keep small-group pilgrimage transportation economical with Maruti Suzuki Ertiga cab rental arrangements. Flexible chauffeur-driven packages support family devotees, senior citizens, religious journeys, and extended highway travel according to confirmed passenger seating and luggage capacity."
    },
    {
      name: "Mumbai to Ayodhya Sedan Cab",
      description:
        "Individual devotees, couples, and small families can explore economical sedan cab rentals for Ayodhya journeys. Swift Dzire, Toyota Etios, Hyundai Aura, and Honda Amaze booking enquiries provide practical transportation options for comfortable long-distance religious travel."
    },
    {
      name: "Mumbai to Ayodhya SUV Cab",
      description:
        "Passengers seeking additional cabin space can explore SUV and MPV cab rental arrangements for their Ayodhya pilgrimage. Suitable vehicle configurations accommodate family devotees, senior citizens, luggage requirements, convenient rest breaks, and extended interstate transportation schedules."
    },
    {
      name: "Mumbai to Ayodhya Swift Dzire Cab",
      description:
        "Maruti Suzuki Swift Dzire provides practical sedan transportation for economical Mumbai to Ayodhya pilgrimage journeys. Explore customised rental packages for individual devotees, couples, and small families according to passenger requirements, journey distance, and preferred travel schedules."
    },
    {
      name: "Mumbai to Ayodhya Kia Carens Cab",
      description:
        "Enjoy modern cabin comfort and versatile passenger seating with Kia Carens cab rental arrangements from Mumbai to Ayodhya. Suitable transportation packages accommodate family pilgrimages, senior citizen journeys, religious sightseeing, and personalised multi-day interstate travel itineraries."
    },
    {
      name: "Mumbai to Ayodhya 7 Seater Cab",
      description:
        "Arrange convenient small-group pilgrimage transportation with seven-seater cab rental enquiries from Mumbai. Explore Ertiga, Kia Carens, and Innova Crysta configurations while confirming driver-inclusive seating capacity, available luggage space, passenger requirements, and suitable religious travel arrangements."
    },
    {
      name: "Mumbai to Ayodhya Luxury Taxi",
      description:
        "Make your extended pilgrimage journey more comfortable with luxury taxi rental enquiries between Mumbai and Ayodhya. Discuss preferred premium vehicle models, cabin amenities, passenger seating, luggage requirements, and personalised chauffeur-driven transportation packages according to confirmed availability."
    },
    {
      name: "Mumbai to Ayodhya Family Pilgrimage Cab",
      description:
        "Create meaningful spiritual memories with your loved ones through customised family pilgrimage cab transportation. Suitable vehicle arrangements support children, senior citizens, family luggage, convenient meal breaks, flexible temple visits, and personalised overnight schedules throughout your Ayodhya journey."
    },
    {
      name: "Mumbai to Ayodhya Ram Mandir Darshan Cab",
      description:
        "Seek divine blessings at Shri Ram Janmabhoomi Mandir with dedicated darshan cab transportation from Mumbai. Personalised pilgrimage packages support family devotees, senior citizens, religious groups, and additional visits to Hanuman Garhi, Kanak Bhawan, and Saryu River ghats."
    },
    {
      name: "Mumbai to Ayodhya Religious Tour Package",
      description:
        "Embark on a meaningful spiritual journey with customised Ayodhya religious tour transportation packages. Plan Ram Mandir darshan, Hanuman Garhi visits, Saryu River aarti, local temple sightseeing, and optional extended pilgrimages to Varanasi and Prayagraj."
    },
    {
      name: "Mumbai to Ayodhya Outstation Car Rental",
      description:
        "Choose suitable outstation car rental arrangements for your extended pilgrimage from Mumbai to Ayodhya. Flexible chauffeur-driven packages accommodate family devotees, religious ceremonies, overnight halts, intermediate sightseeing destinations, and convenient one-way or round-trip transportation requirements."
    },
    {
      name: "Mumbai to Ayodhya Long Distance Taxi",
      description:
        "Prepare for an extended interstate road journey with dedicated Mumbai to Ayodhya long-distance taxi arrangements. Discuss passenger comfort, luggage capacity, planned rest breaks, overnight stops, driver arrangements, and expected journey duration before confirming your pilgrimage transportation."
    },
    {
      name: "Mumbai to Ayodhya Cab Booking Online",
      description:
        "Simplify your upcoming religious journey through convenient online cab booking enquiries with DK Tours & Travels. Submit your pickup address, Ayodhya destination details, travel dates, passenger count, and preferred vehicle category to receive customised rental quotations."
    },
    {
      name: "Mumbai to Ayodhya Travel Package by Car",
      description:
        "Experience the flexibility of a personalised Ayodhya travel package by private car. Customise your pilgrimage itinerary with preferred temple visits, intermediate sightseeing stops, overnight halts, convenient meal breaks, and return transportation according to your family's travel preferences."
    },
    {
      name: "Best Cab Service Mumbai to Ayodhya",
      description:
        "Selecting the best cab service for an Ayodhya pilgrimage involves reviewing passenger comfort, vehicle condition, driver arrangements, interstate permits, rental transparency, and itinerary flexibility. DK Tours & Travels offers personalised transportation enquiries for diverse religious journeys."
    },
    {
      name: "Affordable Mumbai to Ayodhya Taxi Booking",
      description:
        "Manage pilgrimage transportation expenses with affordable Mumbai to Ayodhya taxi booking enquiries. Compare economical sedan rentals, spacious family vehicles, direct one-way transfers, and customised round-trip packages according to passenger requirements, journey duration, and preferred travel budgets."
    },
    {
      name: "Mumbai to Ayodhya Airport Transfer Cab",
      description:
        "Coordinate important flight connections with dedicated Mumbai to Ayodhya airport transfer cab arrangements. Suitable transportation packages support Mumbai Airport pickups, destination transfers to Maharishi Valmiki International Airport, family devotees, and customised long-distance airport transportation requirements."
    },
    {
      name: "Mumbai to Ayodhya Private Car with Driver",
      description:
        "Focus on your spiritual experiences while leaving unfamiliar route navigation and vehicle handling to your assigned driver. Dedicated private car rental arrangements support flexible temple visits, convenient rest breaks, overnight halts, and personalised pilgrimage journeys."
    }
  ],

  tableData: [
    ["Mumbai to Ayodhya Cab"],
    ["Mumbai to Ayodhya Taxi"],
    ["Mumbai to Ayodhya Cab Fare"],
    ["Mumbai to Ayodhya Taxi Fare"],
    ["Mumbai to Ayodhya Car Rental"],
    ["Mumbai to Ayodhya Cab Booking"],
    ["Mumbai to Ayodhya Taxi Service"],
    ["Mumbai to Ayodhya One Way Cab"],
    ["Mumbai to Ayodhya One Way Taxi"],
    ["Mumbai to Ayodhya Round Trip Cab"],
    ["Mumbai to Ayodhya Return Taxi Fare"],
    ["Mumbai to Ayodhya Car Hire"],
    ["Mumbai to Ayodhya Cab Price"],
    ["Mumbai to Ayodhya Taxi Charges"],
    ["Mumbai Airport to Ayodhya Cab"],
    ["Mumbai Airport to Ayodhya Taxi"],
    ["Navi Mumbai to Ayodhya Cab"],
    ["Thane to Ayodhya Taxi"],
    ["Mumbai to Ayodhya Outstation Cab"],
    ["Mumbai to Ayodhya Private Taxi"],
    ["Mumbai to Ayodhya Innova Cab"],
    ["Mumbai to Ayodhya Innova Crysta Cab"],
    ["Mumbai to Ayodhya Ertiga Cab"],
    ["Mumbai to Ayodhya Sedan Cab"],
    ["Mumbai to Ayodhya SUV Cab"],
    ["Mumbai to Ayodhya Swift Dzire Cab"],
    ["Mumbai to Ayodhya Kia Carens Cab"],
    ["Mumbai to Ayodhya 7 Seater Cab"],
    ["Mumbai to Ayodhya Luxury Taxi"],
    ["Mumbai to Ayodhya Family Pilgrimage Cab"],
    ["Mumbai to Ayodhya Ram Mandir Darshan Cab"],
    ["Mumbai to Ayodhya Religious Tour Package"],
    ["Mumbai to Ayodhya Outstation Car Rental"],
    ["Mumbai to Ayodhya Long Distance Taxi"],
    ["Mumbai to Ayodhya Cab Booking Online"],
    ["Mumbai to Ayodhya Travel Package by Car"],
    ["Best Cab Service Mumbai to Ayodhya"],
    ["Affordable Mumbai to Ayodhya Taxi Booking"],
    ["Mumbai to Ayodhya Airport Transfer Cab"],
    ["Mumbai to Ayodhya Private Car with Driver"]
  ],

  whychoose: [
    {
      WhyChooseheading: "Comfortable And Affordable Mumbai To Ayodhya Cab Service",
      WhyChoosedescription:
        "DK Tours & Travels provides personalised pilgrimage transportation arrangements for devotees travelling from Mumbai to Ayodhya. Suitable rental packages accommodate individual passengers, family devotees, senior citizens, and religious groups seeking comfortable long-distance transportation to sacred destinations."
    },
    {
      WhyChooseheading: "Dedicated Shri Ram Mandir Darshan And Ayodhya Religious Tour Packages",
      WhyChoosedescription:
        "Experience Ayodhya's sacred religious heritage through customised pilgrimage itineraries covering Shri Ram Janmabhoomi Mandir, Hanuman Garhi, Kanak Bhawan, Ram Ki Paidi, and Saryu River ghats according to your preferred darshan schedules and available travel duration."
    },
    {
      WhyChooseheading: "Multiple Sedan SUV Ertiga Kia Carens And Innova Crysta Cab Rental Options",
      WhyChoosedescription:
        "Select suitable transportation according to passenger count, luggage requirements, journey distance, and comfort preferences. Explore Swift Dzire, Toyota Etios, Ertiga, Kia Carens, Innova Crysta, and premium vehicle rental enquiries for economical or comfortable Ayodhya pilgrimage journeys."
    },
    {
      WhyChooseheading: "Transparent Mumbai To Ayodhya Cab Fare And Affordable Taxi Rental Charges",
      WhyChoosedescription:
        "Plan your complete pilgrimage transportation budget with detailed rental quotations before confirming reservations. Review vehicle category, journey distance, booking duration, applicable kilometre allowances, highway tolls, parking expenses, interstate charges, and overnight driver allowances."
    },
    {
      WhyChooseheading: "Flexible Mumbai To Ayodhya One Way And Round Trip Cab Booking Packages",
      WhyChoosedescription:
        "Choose transportation arrangements that complement your religious itinerary and destination stay. Explore direct one-way transfers, complete round-trip pilgrimage journeys, intermediate temple visits, overnight halts, and convenient return schedules according to agreed rental conditions and vehicle availability."
    },
    {
      WhyChooseheading: "Convenient Mumbai Airport Navi Mumbai And Thane To Ayodhya Cab Service",
      WhyChoosedescription:
        "Begin your sacred journey from a convenient pickup location across the Mumbai metropolitan region. Suitable transportation arrangements support Mumbai Airport, Navi Mumbai International Airport, Thane, residential neighbourhoods, hotels, and surrounding accessible locations according to confirmed availability."
    },
    {
      WhyChooseheading: "Comfortable Private Car With Driver For Family Pilgrimage And Long Distance Travel",
      WhyChoosedescription:
        "Enjoy dedicated chauffeur-driven transportation throughout your family's extended spiritual journey. Personalised rental arrangements accommodate senior citizen comfort, passenger seating requirements, family luggage, convenient meal breaks, scheduled driver rest stops, and flexible overnight travel planning."
    },
    {
      WhyChooseheading: "Easy Online Mumbai To Ayodhya Cab Booking And Customised Spiritual Travel Assistance",
      WhyChoosedescription:
        "Organise your upcoming Ram Mandir pilgrimage through convenient advance booking assistance with DK Tours & Travels. Share your pickup address, travel dates, passenger count, preferred vehicle category, and religious itinerary to receive customised quotations and coordinated transportation arrangements."
    }
  ]
};

const faqData = [
  {
    question: "Planning a spiritual journey from Mumbai to Ayodhya by cab?",
    answer: "Pune Taxi Service offers customised Mumbai to Ayodhya Cab rental options for devotees, families, and religious travel groups.",
  },
  {
    question: "What is the approximate road distance between Mumbai and Ayodhya?",
    answer: "Ayodhya is approximately 1,500–1,600 kilometres from Mumbai, depending on the selected highway route and boarding location.",
  },
  {
    question: "Which religious attractions can devotees visit in Ayodhya?",
    answer: "Major spiritual attractions include Shri Ram Janmabhoomi Temple, Hanuman Garhi, Kanak Bhawan, Dashrath Mahal, and Saryu Ghat.",
  },
  {
    question: "Would an Innova Crysta be suitable for this pilgrimage?",
    answer: "Innova Crysta offers spacious seating and comfortable interiors, making it a practical choice for extended family pilgrimages.",
  },
  {
    question: "Can Varanasi and Prayagraj be included in the Ayodhya tour?",
    answer: "Extended pilgrimage itineraries may cover Kashi Vishwanath Temple, Triveni Sangam, and Ayodhya's sacred attractions within one package.",
  },
  {
    question: "Are overnight halts recommended during Mumbai to Ayodhya travel?",
    answer: "Scheduled overnight stops and regular refreshment breaks help make this long-distance road journey more comfortable and manageable.",
  },
  {
    question: "How is the Mumbai to Ayodhya cab package priced?",
    answer: "The quotation depends on vehicle type, total travel distance, rental days, driver allowances, tolls, and interstate expenses.",
  },
  {
    question: "Do larger devotional groups have dedicated vehicle options?",
    answer: "Tempo Traveller and Force Urbania rental enquiries are suitable for group pilgrimages requiring additional passenger seating.",
  },
  {
    question: "Is a return cab journey from Ayodhya to Mumbai possible?",
    answer: "Round-trip packages can accommodate temple visits, local sightseeing, overnight stays, and scheduled return transportation to Mumbai.",
  },
  {
    question: "When should devotees confirm their Ayodhya cab booking?",
    answer: "Reserve your preferred vehicle with Pune Taxi Service well before departure, especially during Ram Navami and major religious festivals.",
  },
];

const testimonials = [
  {
    id: 1,
    name: "Mr. Raghunath Bhalerao",
    feedback: "Shri Ram Mandir darshan was a special occasion for our family. The customised Ayodhya cab package suited our pilgrimage plans.",
    rating: 5,
  },
  {
    id: 2,
    name: "Mrs. Vaishali Kirtane",
    feedback: "Including Varanasi and Prayagraj made our spiritual itinerary more meaningful. Pune Taxi Service explained suitable vehicles and multi-day travel arrangements.",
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
  "name": "Mumbai to Ayodhya Cab",
  "image": "https://www.dktourstravels.com/assets/images/mumbai-to-ayodhya-cab.webp",
  "description": "Experience a memorable spiritual journey with Mumbai to Ayodhya Cab from DK Tours & Travels. Visit Shri Ram Janmabhoomi Temple, Hanuman Garhi, Kanak Bhawan and the sacred Saryu River with comfortable transportation. Our personalized Ram Mandir darshan tour packages with long-distance car rental include Swift Dzire, Ertiga, Kia Carens, Innova Crysta and Tempo Traveller options. Arrange professional drivers, doorstep pickups, one-way drops and flexible multiday pilgrimage itineraries for families, senior citizens and devotional groups.",
  "brand": {
    "@type": "Brand",
    "name": "DK Tours & Travels"
  },
  "aggregateRating": {
    "@type": "AggregateRating",
    "ratingValue": "4.8",
    "ratingCount": "17684"
  },
  "offers": {
    "@type": "Offer",
    "priceCurrency": "INR",
    "availability": "https://schema.org/InStock",
    "url": "https://www.dktourstravels.com/mumbai-to-ayodhya-cab"
  }
};





  return (
    <div>

<Helmet>
  <title>Mumbai to Ayodhya Cab | Personalized Ram Mandir Darshan Tour Packages with Long Distance Car Rental | +91 7498222026</title>

  <meta
    name="description"
    content="Book Mumbai to Ayodhya Cab with DK Tours & Travels for Ram Mandir darshan, comfortable pilgrimage journeys and customized religious tour packages. Call +91 7498222026."
  />

  <meta
    name="keywords"
    content="Mumbai to Ayodhya Cab, Mumbai to Ayodhya Taxi, Mumbai to Ayodhya Cab Fare, Mumbai to Ayodhya Taxi Fare, Mumbai to Ayodhya Car Rental, Mumbai to Ayodhya Cab Booking, Mumbai to Ayodhya Taxi Service, Mumbai to Ayodhya One Way Cab, Mumbai to Ayodhya Round Trip Cab, Ram Mandir Darshan Tour Package Mumbai"
  />

  <link
    rel="canonical"
    href="https://www.dktourstravels.com/mumbai-to-ayodhya-cab"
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
              <img src='/images/keyword/64.jpg' alt='img' className='img-fluid' />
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

export default Mumbaitoayodhyacab;