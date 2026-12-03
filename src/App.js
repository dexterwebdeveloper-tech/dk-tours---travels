
import './App.css';
import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import 'bootstrap/dist/css/bootstrap.min.css';
import "@fortawesome/fontawesome-free/css/all.min.css";
import Header from './components/Header';
import HeroSection from './components/HeroSlider';
import Mumbaioutstationcabs from './pages/Mumbai Outstation Cabs';
import AboutSection from './components/AboutSection';
import Footer from './components/Footer';
import TermsConditions from './components/TermsConditions';
import PrivacyPolicy from './components/PrivacyPolicy';
import ContactInfo from './pages/ContactInfo';
import Enquiry from './pages/Enquiry';
import Career from './pages/Career';
import Gallery from './pages/Gallery';
import ScrollToTop from './components/ScrollToTop';
import Mumbaitomahabaleshwarcab from './pages/Mumbai to Mahabaleshwar Cab';
import Mumbaitogoacab from './pages/Mumbai to Goa Cabs';
import Mumbaitoshirdicab from './pages/Mumbai to Shirdi Cab';
import Mumbaitonashikcab from './pages/Mumbai to Nashik Cab';
import Mumbaitokolhapurcab from './pages/Mumbai to Kolhapur Cab';
import Mumbaitopunecab from './pages/Mumbai to Pune Cab';
import Mumbaitoaurangabadcab from './pages/Mumbai to Aurangabad Cab';
import Mumbaitobhimashakarcab from './pages/Mumbai to Bhimashankar Cab';
import Mumbaitoashtavinayakcab from './pages/Mumbai to Ashtavinayak Cab Service';
import Mumbaitofivejyotilingacab from './pages/Mumbai to 5 Jyotirlinga Cab';
import Mumbaitolonavalacab from './pages/Mumbai to Lonavala Cab';
import Mumbaitokonkandarshancab from './pages/Mumbai to Konkan Darshan Cab Booking';
import Mumbaitoalibaugcabs from './pages/Mumbai to Alibaug Cab';
import Mumbaitoahmednagarcab from './pages/Mumbai to Ahmednagar Cab';
import Mumbaitomatherancab from './pages/Mumbai to Matheran Cab';
import Mumbaitojalgaoncab from './pages/Mumbai to Jalgaon Cab Booking  Dhule';
import Mumbaitolavasacab from './pages/Mumbai to Lavasa Cab';
import Mumbaitopanchganicab from './pages/Mumbai to Panchgani Cab';
import Mumbaitokhandalataxi from './pages/Mumbai to Khandala Taxi Fare';
import Mumbaitosuratcab from './pages/Mumbai to Surat Cab';
import Mumbaitoahmdabadcab from './pages/Mumbai to Ahmedabad Cab';
import Mumbaitonarmadaprikramacab from './pages/Mumbai to Narmada Parikrama Cab Booking';
import Mumbaitobarodacab from './pages/Mumbai to Baroda Cabs';
import Mumbaitodamantaxi from './pages/Mumbai to Daman Taxi';
import Mumbaitovapicab from './pages/Mumbai to Vapi Cab';
import Mumbaitobanglorecab from './pages/Mumbai to Bangalore Cab';
import Mumbaitoindorecab from './pages/Mumbai to Indore Cab';
import Mumbaitojaipurtaxi from './pages/Mumbai to Jaipur Taxi';
import Mumbaiairporttopunecabs from './pages/Mumbai Airport to Pune Cabs';
import Mumbaitoimagicacab from './pages/Mumbai to Imagica Cab';
import Cabserviceinmumbai from './pages/Cab Service in Mumbai';
import Besttaxiserviceinmumbai from './pages/Best Taxi Service in Mumbai';
import Onlinetaxibooking from './pages/Online Taxi Booking Mumbai';
import Mumbaidarshancabs from './pages/Mumbai Darshan Cabs';
import Weddingcarrentalmumbai from './pages/Wedding Car Rental Mumbai';
import Onewaycabservice from './pages/One Way Cab Service';
import Corporatecabserviceinmumbai from './pages/Corporate Cab Services in Mumbai';
import Cabcompaniesinmumbai from './pages/Cab Companies in Mumbai';
import Mumbaicarentalservice from './pages/Mumbai Car Rental Service';
import Roundtriptcabbookingmumbai from './pages/Round Trip Cab Booking Mumbai';
import Cabserviceinthane from './pages/Cab Service in Thane';
import Cabservicenearmemumbai from './pages/Cab Service Near Me Mumbai';
import Swiftdzireonrentinmumbai from './pages/Swift Dzire on Rent in Mumbai';
import Cabserviceinnavimumbai from './pages/Cab Service in Navi Mumbai';
import Taxiserviceatmumbai from './pages/Taxi Service at Mumbai International Airport';
import Cabserviceinkallyan from './pages/Cab Service in Kalyan  Cab Service in Dombivali';
import Innovacarrentalmumbai from './pages/Innova Car Rental Mumbai';
import Innovacrystaonrentinmumbai from './pages/Innova Crysta on Rent in Mumbai';
import Ertigaonrentinmumbai from './pages/Ertiga On Rent in Mumbai';
import Sedancabservicemumbai from './pages/Sedan Cab Service Mumbai';
import Tempotravelleronrentinpune from './pages/Tempo Traveller On Rent Mumbai';
import Minibusonrentinmumbai from './pages/Mini Bus on Rent in Mumbai';
import Kiacarencecabservice from './pages/Kia Carens Cab Service in Mumbai';
import Toyotaetiononrentunmumbai from './pages/Toyota Etios on Rent in Mumbai';
import Carrentalinmumbai from './pages/Car Rental Mumbai';
import Exploreindiapanindiacab from './pages/Explore India  Pan India Cab Booking Services';
import Mumbaitopandharpurakkalkottuljapur from './pages/Mumbai to Pandharpur Akkalkot Tuljapur Cab Booking';
import Outstationtaxiserviceinmumbai from './pages/Outstation Taxi Service in Mumbai';
import Carhireforoutstation from './pages/Car Hire for Outstation in Mumbai';
import Mumbaitohyderabadcabs from './pages/Mumbai to Hyderabad Cabs';
import Mumbaicabservice from './pages/Mumbai Cab Service';
import Bestcabservice from './pages/Best Cab Service in Mumbai';
import Mumbaitoayodhyacab from './pages/Mumbai to Ayodhya Cab';
import Mumbaitosaputaracabs from './pages/Mumbai to Saputara Cabs';
import Mumbaitobhopalcabs from './pages/Mumbai to Bhopal Cab';
import Mumbaitotelanganacab from './pages/Mumbai to Telangana Cab Service';
import Mumbaitoshirdishignaurcab from './pages/Mumbai to Shani Shingnapur Cab';
import Mumbaitotrimkeahwarcab from './pages/Mumbai to Trimbakeshwar Cab';
import Mumbaiairporttovadodaracab from './pages/Mumbai Airport to Vadodara Cab';
import Mumbaitosolapurcab from './pages/Mumbai to Solapur Cab';
import Mumbaitoratnagiricab from './pages/Mumbai to Ratnagiri Cab';
import Mumbaitogrishneshwarcab from './pages/Mumbai to Grishneshwar Cab';
import Mumbaitopalgharcab from './pages/Mumbai to Palghar Cab';
import Mumbaitoujjaincabs from './pages/Mumbai to Ujjain Cab';
import Mumbaitojaipurcab from './pages/Mumbai to Jaipur Cab';
import Mumbaitogujratcab from './pages/Mumbai to Gujarat Cab';
import Innovaonrentmumbai from './pages/Innova On Rent Mumbai';
import Kiacarenceonrentinmumbai from './pages/Kia Carens On Rent in Mumbai';
import Navimumbaiairportcab from './pages/Navi Mumbai Airport Cab';
import Navimumbaiairportcabservice from './pages/Navi Mumbai Airport Cab Service';
import Navimumbaiairporttopunecab from './pages/Navi Mumbai Airport to Pune Cab';
import Navimumbaiairporttonahsikcab from './pages/Navi Mumbai Airport to Nashik Cab';
import Onlinecabbookingnavimumbai from './pages/Online Cab Booking Navi Mumbai Airport';
import Navimumbaiairporttolonavalacabs from './pages/Navi Mumbai Airport to Lonavala Cabs';
import Mumbaiairportcabservice from './pages/Mumbai Airport Cab Service';
import Navimumbaitomahabaleshwarcab from './pages/Navi Mumbai to Mahabaleshwar Cab';
import Navimumbaitoshirditaxifare from './pages/Navi Mumbai to Shirdi Taxi Fare';
import Navimumbaitaxiservice from './pages/Navi Mumbai Taxi Service';
import Cheapestcabserviceinmumbai from './pages/Cheapest Cab Service in Mumbai';
import Navimumbaitokilhapurcab from './pages/Navi Mumbai to Kolhapur Cab';
import Innovacrystaonrentinnavimumbai from './pages/Innova Crysta on Rent in Navi Mumbai';
import Ertigaonrentinnavimumbai from './pages/Ertiga on Rent in Navi Mumbai';
import Swiftdzireonrentinnavimumbai from './pages/Swift Dzire on Rent in Navi Mumbai';
import Navimumbaiairporttogoacab from './pages/Navi Mumbai Airport to Goa Cabs';
import Navimumbaiinternatinalairport from './pages/Navi Mumbai International Airport Cab';
import Navimumbaitoashtavinayakacab from './pages/Navi Mumbai to Ashtavinayak Cab Service';
import Navimumbaitofivejyotilingacab from './pages/Navi Mumbai to 5 Jyotirlinga Darshan Cab';
import Roundtripcabnavimumbai from './pages/Round Trip Cab Navi Mumbai';
import Outstationcabservice from './pages/Outstation Cab Service Navi Mumbai';
import Navimumbaitopunedailycab from './pages/Navi Mumbai to Pune Daily Cab Service';
import Navimumbaicorporatecab from './pages/Navi Mumbai Corporate Cab Service';
import Navimumaiinternatinalairportnmia from './pages/Navi Mumbai International Airport (NMIA) Cabs';
import Mumbaitkhatushyamcab from './pages/Mumbai to Khatu Shyam Cab';
import Mumbaitonagpurcab from './pages/Mumbai to Nagpur Cab';
import Mumbaitopimprichichwad from './pages/Mumbai to Pimpri Chinchwad Cabs';
import Navimumbaitogoacabservice from './pages/Navi Mumbai to Goa Cab Service';
import Mumbaiairporttogoacab from './pages/Mumbai Airport to Goa Cab';
import Mumbaitogoaonewwaycab from './pages/Mumbai to Goa One Way Cab';
import Thanetogoacabs from './pages/Thane to Goa Cabs';
import Bestmumbaitogoacabservice from './pages/Best Mumbai to Goa Cab Service';
import Mumbaitogoacabbooking from './pages/Mumbai to Goa Cab Booking';
import Kharghartaxiservice from './pages/Kharghar Taxi Services';
import Mumbaiairportcabs from './pages/Mumbai Airport Cabs';
import Cabserviceinkopar from './pages/Cab Service in Kopar Khairane';
import Cabserviceinairoli from './pages/Cab Service in Airoli';
import Cabservceinghansoli from './pages/Cab Service in Ghansoli';
import Cabservicemahape from './pages/Cab Service Mahape';
import Cabservicturbbhe from './pages/Cabs Service Turbhe';
import Cabservicevashi from './pages/Cab Service in Vashi';
import Cabserviceinnerul from './pages/Cab Service In Nerul';
import Cabserviceincbdbelapur from './pages/Cab Service in CBD Belapur';
import Cabserviceinnewpanvel from './pages/Cab Service in New Panvel';
import Cabserviceintaloja from './pages/Cab Service in Taloja';
import Mumbaicorporatecabservice from './pages/Mumbai Corporate Cabs Service';
import OnlinePayment from './components/OnlinePayment';
import OurFleets from './pages/OurFleets';
import Services from './pages/Services';
import Packages from './pages/Packages';
import OurNetwork from './pages/OurNetwork';
import ContactButtons from './components/ContactButtons';

function App() {
  return (
    <Router>
      <ContactButtons />
      <ScrollToTop />
<Header />
      <Routes>
        <Route path="/" element={<HeroSection />} />
        <Route path="/about-us" element={<AboutSection />} />
        <Route path="/term-condition" element={<TermsConditions />} />
        <Route path="/privacy-policy" element={<PrivacyPolicy />} />
        <Route path="/contact-us" element={<ContactInfo />} />
        <Route path="/enquiry" element={<Enquiry />} />
        <Route path="/services" element={<Services />} />
        <Route path="/career" element={<Career />} />
        <Route path="/OurNetwork" element={<OurNetwork />} />
        <Route path="/packages" element={<Packages />} />
        <Route path="/our-fleet" element={<OurFleets />} />
        <Route path="/Online-Payment" element={<OnlinePayment />} />
        <Route path="/gallery" element={<Gallery />} />
        <Route path="/mumbai-outstation-cabs" element={<Mumbaioutstationcabs />} />

<Route path="/mumbai-to-mahabaleshwar-cab" element={<Mumbaitomahabaleshwarcab />} />
<Route path="/mumbai-to-goa-cabs" element={<Mumbaitogoacab />} />
<Route path="/mumbai-to-shirdi-cab" element={<Mumbaitoshirdicab />} />
<Route path="/mumbai-to-nashik-cab" element={<Mumbaitonashikcab />} />
<Route path="/mumbai-to-kolhapur-cab" element={<Mumbaitokolhapurcab />} />
<Route path="/mumbai-to-pune-cab" element={<Mumbaitopunecab />} />
<Route path="/mumbai-to-aurangabad-cab" element={<Mumbaitoaurangabadcab />} />
<Route path="/mumbai-to-bhimashankar-cab" element={<Mumbaitobhimashakarcab />} />
<Route path="/mumbai-to-ashtavinayak-cab-service" element={<Mumbaitoashtavinayakcab />} />
<Route path="/mumbai-to-5-jyotirlinga-cab" element={<Mumbaitofivejyotilingacab />} />
<Route path="/mumbai-to-lonavala-cab" element={<Mumbaitolonavalacab />} />
<Route path="/mumbai-to-konkan-darshan-cab-booking" element={<Mumbaitokonkandarshancab />} />
<Route path="/mumbai-to-alibaug-cab" element={<Mumbaitoalibaugcabs />} />
<Route path="/mumbai-to-ahmednagar-cab" element={<Mumbaitoahmednagarcab />} />
<Route path="/mumbai-to-matheran-cab" element={<Mumbaitomatherancab />} />
<Route path="/mumbai-to-jalgaon-cab-booking-dhule" element={<Mumbaitojalgaoncab />} />
<Route path="/mumbai-to-lavasa-cab" element={<Mumbaitolavasacab />} />
<Route path="/mumbai-to-panchgani-cab" element={<Mumbaitopanchganicab />} />
<Route path="/mumbai-to-khandala-taxi-fare" element={<Mumbaitokhandalataxi />} />
<Route path="/mumbai-to-surat-cab" element={<Mumbaitosuratcab />} />
<Route path="/mumbai-to-ahmedabad-cab" element={<Mumbaitoahmdabadcab />} />
<Route path="/mumbai-to-narmada-parikrama-cab-booking" element={<Mumbaitonarmadaprikramacab />} />
<Route path="/mumbai-to-baroda-cabs" element={<Mumbaitobarodacab />} />
<Route path="/mumbai-to-daman-taxi" element={<Mumbaitodamantaxi />} />
<Route path="/mumbai-to-vapi-cab" element={<Mumbaitovapicab />} />
<Route path="/mumbai-to-bangalore-cab" element={<Mumbaitobanglorecab />} />
<Route path="/mumbai-to-indore-cab" element={<Mumbaitoindorecab />} />
<Route path="/mumbai-to-jaipur-taxi" element={<Mumbaitojaipurtaxi />} />
<Route path="/mumbai-airport-to-pune-cabs" element={<Mumbaiairporttopunecabs />} />
<Route path="/mumbai-to-imagica-cab" element={<Mumbaitoimagicacab />} />
<Route path="/cab-service-in-mumbai" element={<Cabserviceinmumbai />} />
<Route path="/best-taxi-service-in-mumbai" element={<Besttaxiserviceinmumbai />} />
<Route path="/online-taxi-booking-mumbai" element={<Onlinetaxibooking />} />
<Route path="/mumbai-darshan-cabs" element={<Mumbaidarshancabs />} />
<Route path="/wedding-car-rental-mumbai" element={<Weddingcarrentalmumbai />} />
<Route path="/one-way-cab-service" element={<Onewaycabservice />} />
<Route path="/corporate-cab-services-in-mumbai" element={<Corporatecabserviceinmumbai />} />
<Route path="/cab-companies-in-mumbai" element={<Cabcompaniesinmumbai />} />
<Route path="/mumbai-car-rental-service" element={<Mumbaicarentalservice />} />
<Route path="/round-trip-cab-booking-mumbai" element={<Roundtriptcabbookingmumbai />} />
<Route path="/cab-service-in-thane" element={<Cabserviceinthane />} />
<Route path="/cab-service-near-me-mumbai" element={<Cabservicenearmemumbai />} />
<Route path="/swift-dzire-on-rent-in-mumbai" element={<Swiftdzireonrentinmumbai />} />
<Route path="/cab-service-in-navi-mumbai" element={<Cabserviceinnavimumbai />} />
<Route path="/taxi-service-at-mumbai-international-airport" element={<Taxiserviceatmumbai />} />
<Route path="/cab-service-in-kalyan-cab-service-in-dombivali" element={<Cabserviceinkallyan />} />


<Route path="/innova-car-rental-mumbai" element={<Innovacarrentalmumbai />} />
<Route path="/innova-crysta-on-rent-in-mumbai" element={<Innovacrystaonrentinmumbai />} />
<Route path="/ertiga-on-rent-in-mumbai" element={<Ertigaonrentinmumbai />} />
<Route path="/sedan-cab-service-mumbai" element={<Sedancabservicemumbai />} />
<Route path="/tempo-traveller-on-rent-mumbai" element={<Tempotravelleronrentinpune />} />
<Route path="/mini-bus-on-rent-in-mumbai" element={<Minibusonrentinmumbai />} />
<Route path="/kia-carens-cab-service-in-mumbai" element={<Kiacarencecabservice />} />
<Route path="/toyota-etios-on-rent-in-mumbai" element={<Toyotaetiononrentunmumbai />} />
<Route path="/car-rental-mumbai" element={<Carrentalinmumbai />} />
<Route path="/explore-india-pan-india-cab-booking-services" element={<Exploreindiapanindiacab />} />
<Route path="/mumbai-to-pandharpur-akkalkot-tuljapur-cab-booking" element={<Mumbaitopandharpurakkalkottuljapur />} />
<Route path="/outstation-taxi-service-in-mumbai" element={<Outstationtaxiserviceinmumbai />} />
<Route path="/car-hire-for-outstation-in-mumbai" element={<Carhireforoutstation />} />
<Route path="/mumbai-to-hyderabad-cabs" element={<Mumbaitohyderabadcabs />} />
<Route path="/mumbai-cab-service" element={<Mumbaicabservice />} />
<Route path="/best-cab-service-in-mumbai" element={<Bestcabservice />} />
<Route path="/mumbai-to-ayodhya-cab" element={<Mumbaitoayodhyacab />} />
<Route path="/mumbai-to-saputara-cabs" element={<Mumbaitosaputaracabs />} />
<Route path="/mumbai-to-bhopal-cab" element={<Mumbaitobhopalcabs />} />
<Route path="/mumbai-to-telangana-cab-service" element={<Mumbaitotelanganacab />} />
<Route path="/mumbai-to-shani-shingnapur-cab" element={<Mumbaitoshirdishignaurcab />} />
<Route path="/mumbai-to-trimbakeshwar-cab" element={<Mumbaitotrimkeahwarcab />} />
<Route path="/mumbai-airport-to-vadodara-cab" element={<Mumbaiairporttovadodaracab />} />
<Route path="/mumbai-to-solapur-cab" element={<Mumbaitosolapurcab />} />
<Route path="/mumbai-to-ratnagiri-cab" element={<Mumbaitoratnagiricab />} />
<Route path="/mumbai-to-grishneshwar-cab" element={<Mumbaitogrishneshwarcab />} />
<Route path="/mumbai-to-palghar-cab" element={<Mumbaitopalgharcab />} />
<Route path="/mumbai-to-ujjain-cab" element={<Mumbaitoujjaincabs />} />
<Route path="/mumbai-to-jaipur-cab" element={<Mumbaitojaipurcab />} />
<Route path="/mumbai-to-gujarat-cab" element={<Mumbaitogujratcab />} />
<Route path="/innova-on-rent-mumbai" element={<Innovaonrentmumbai />} />
<Route path="/kia-carens-on-rent-in-mumbai" element={<Kiacarenceonrentinmumbai />} />
<Route path="/navi-mumbai-airport-cab" element={<Navimumbaiairportcab />} />
<Route path="/navi-mumbai-airport-cab-service" element={<Navimumbaiairportcabservice />} />
<Route path="/navi-mumbai-airport-to-pune-cab" element={<Navimumbaiairporttopunecab />} />
<Route path="/navi-mumbai-airport-to-nashik-cab" element={<Navimumbaiairporttonahsikcab />} />
<Route path="/online-cab-booking-navi-mumbai-airport" element={<Onlinecabbookingnavimumbai />} />
<Route path="/navi-mumbai-airport-to-lonavala-cabs" element={<Navimumbaiairporttolonavalacabs />} />
<Route path="/mumbai-airport-cab-service" element={<Mumbaiairportcabservice />} />
<Route path="/navi-mumbai-to-mahabaleshwar-cab" element={<Navimumbaitomahabaleshwarcab />} />

<Route path="/navi-mumbai-to-shirdi-taxi-fare" element={<Navimumbaitoshirditaxifare />} />
<Route path="/navi-mumbai-taxi-service" element={<Navimumbaitaxiservice />} />
<Route path="/cheapest-cab-service-in-mumbai" element={<Cheapestcabserviceinmumbai />} />
<Route path="/navi-mumbai-to-kolhapur-cab" element={<Navimumbaitokilhapurcab />} />
<Route path="/innova-crysta-on-rent-in-navi-mumbai" element={<Innovacrystaonrentinnavimumbai />} />
<Route path="/ertiga-on-rent-in-navi-mumbai" element={<Ertigaonrentinnavimumbai />} />
<Route path="/swift-dzire-on-rent-in-navi-mumbai" element={<Swiftdzireonrentinnavimumbai />} />
<Route path="/navi-mumbai-airport-to-goa-cabs" element={<Navimumbaiairporttogoacab />} />
<Route path="/navi-mumbai-international-airport-cab" element={<Navimumbaiinternatinalairport />} />
<Route path="/navi-mumbai-to-ashtavinayak-cab-service" element={<Navimumbaitoashtavinayakacab />} />
<Route path="/navi-mumbai-to-5-jyotirlinga-darshan-cab" element={<Navimumbaitofivejyotilingacab />} />
<Route path="/round-trip-cab-navi-mumbai" element={<Roundtripcabnavimumbai />} />
<Route path="/outstation-cab-service-navi-mumbai" element={<Outstationcabservice />} />
<Route path="/navi-mumbai-to-pune-daily-cab-service" element={<Navimumbaitopunedailycab />} />
<Route path="/navi-mumbai-corporate-cab-service" element={<Navimumbaicorporatecab />} />
<Route path="/navi-mumbai-international-airport-nmia-cabs" element={<Navimumaiinternatinalairportnmia />} />
<Route path="/mumbai-to-khatu-shyam-cab" element={<Mumbaitkhatushyamcab />} />
<Route path="/mumbai-to-nagpur-cab" element={<Mumbaitonagpurcab />} />
<Route path="/mumbai-to-pimpri-chinchwad-cabs" element={<Mumbaitopimprichichwad />} />
<Route path="/navi-mumbai-to-goa-cab-service" element={<Navimumbaitogoacabservice />} />
<Route path="/mumbai-airport-to-goa-cab" element={<Mumbaiairporttogoacab />} />
<Route path="/mumbai-to-goa-one-way-cab" element={<Mumbaitogoaonewwaycab />} />
<Route path="/thane-to-goa-cabs" element={<Thanetogoacabs />} />
<Route path="/best-mumbai-to-goa-cab-service" element={<Bestmumbaitogoacabservice />} />
<Route path="/mumbai-to-goa-cab-booking" element={<Mumbaitogoacabbooking />} />
<Route path="/kharghar-taxi-services" element={<Kharghartaxiservice />} />
<Route path="/mumbai-airport-cabs" element={<Mumbaiairportcabs />} />
<Route path="/cab-service-in-kopar-khairane" element={<Cabserviceinkopar />} />
<Route path="/cab-service-in-airoli" element={<Cabserviceinairoli />} />
<Route path="/cab-service-in-ghansoli" element={<Cabservceinghansoli />} />
<Route path="/cab-service-mahape" element={<Cabservicemahape />} />
<Route path="/cabs-service-turbhe" element={<Cabservicturbbhe />} />
<Route path="/cab-service-in-vashi" element={<Cabservicevashi />} />
<Route path="/cab-service-in-nerul" element={<Cabserviceinnerul />} />
<Route path="/cab-service-in-cbd-belapur" element={<Cabserviceincbdbelapur />} />
<Route path="/cab-service-in-new-panvel" element={<Cabserviceinnewpanvel />} />
<Route path="/cab-service-in-taloja" element={<Cabserviceintaloja />} />
<Route path="/mumbai-corporate-cabs-service" element={<Mumbaicorporatecabservice />} />
      </Routes>



      <Footer />
    </Router>
  );
}

export default App;
