
import React, { useState } from "react";
import {
  MapContainer,
  TileLayer,
  Marker,
  Popup,
  Polyline,
  CircleMarker,
  useMap,
} from "react-leaflet";

import L from "leaflet";
import "leaflet/dist/leaflet.css";
import "./OurNetwork.css";

/* =========================================
   COMPANY INFORMATION
========================================= */

const COMPANY_NAME = "DK Tours & Travels";
const WHATSAPP_NUMBER = "917498222026";
const CONTACT_NUMBER = "+91 7498222026";

const MUMBAI = [19.076, 72.8777];

/* =========================================
   NETWORK DESTINATIONS
========================================= */

const networkData = [
  {
    id: 1,
    name: "Mumbai Outstations",
    location: "Mumbai",
    position: [19.076, 72.8777],
    category: "Mumbai Network",
    description:
      "Explore comfortable outstation cab services from Mumbai for family holidays, business trips and intercity travel.",
    icon: "fa-city",
    color: "#102c50",
    link: "/mumbai-outstation-cabs",
  },
  {
    id: 2,
    name: "Mumbai – Pune – Mumbai",
    location: "Pune",
    position: [18.5204, 73.8567],
    category: "Maharashtra",
    description:
      "Convenient one-way and round-trip cab services between Mumbai and Pune for personal and corporate journeys.",
    icon: "fa-exchange-alt",
    color: "#f59e0b",
    link: "/mumbai-to-pune-cab",
  },
  {
    id: 3,
    name: "Pune",
    location: "Pune",
    position: [18.6298, 73.7997],
    category: "Maharashtra",
    description:
      "Cab transportation for Pune city, business locations, industrial areas and nearby outstation destinations.",
    icon: "fa-building",
    color: "#24558a",
  },
  {
    id: 4,
    name: "Nashik",
    location: "Nashik",
    position: [19.9975, 73.7898],
    category: "Maharashtra",
    description:
      "Travel from Mumbai to Nashik for temple visits, vineyard tours, family functions and business meetings.",
    icon: "fa-map-marked-alt",
    color: "#f59e0b",
    link: "/mumbai-to-nashik-cab",
  },
  {
    id: 5,
    name: "Kolhapur",
    location: "Kolhapur",
    position: [16.705, 74.2433],
    category: "Maharashtra",
    description:
      "Enjoy convenient cab journeys to Kolhapur for Mahalaxmi Temple darshan, heritage attractions and family tours.",
    icon: "fa-gopuram",
    color: "#24558a",
    link: "/mumbai-to-kolhapur-cab",
  },
  {
    id: 6,
    name: "Goa",
    location: "Goa",
    position: [15.4909, 73.8278],
    category: "Pan India",
    description:
      "Plan memorable beach holidays, group vacations and weekend getaways with Mumbai to Goa cab services.",
    icon: "fa-umbrella-beach",
    color: "#f59e0b",
    link: "/mumbai-to-goa-cabs",
  },
  {
    id: 7,
    name: "Sambhajinagar (Aurangabad)",
    location: "Chhatrapati Sambhajinagar",
    position: [19.8762, 75.3433],
    category: "Maharashtra",
    description:
      "Discover Ajanta, Ellora, Grishneshwar Jyotirlinga and historical attractions with comfortable outstation transportation.",
    icon: "fa-landmark",
    color: "#24558a",
  },
  {
    id: 8,
    name: "Shirdi",
    location: "Shirdi",
    position: [19.7662, 74.4774],
    category: "Maharashtra",
    description:
      "Convenient pilgrimage cab services for Sai Baba Temple darshan and nearby religious destinations.",
    icon: "fa-praying-hands",
    color: "#f59e0b",
    link: "/mumbai-to-shirdi-cab",
  },
  {
    id: 9,
    name: "Mahabaleshwar",
    location: "Mahabaleshwar",
    position: [17.9307, 73.6477],
    category: "Maharashtra",
    description:
      "Discover scenic viewpoints, strawberry farms and peaceful hill station holidays with private cab transportation.",
    icon: "fa-mountain",
    color: "#24558a",
    link: "/mumbai-to-mahabaleshwar-cab",
  },
  {
    id: 10,
    name: "Lonavala & Khandala",
    location: "Lonavala",
    position: [18.7546, 73.4062],
    category: "Maharashtra",
    description:
      "Enjoy refreshing weekend trips, monsoon sightseeing and scenic hill station journeys from Mumbai.",
    icon: "fa-mountain",
    color: "#f59e0b",
  },
  {
    id: 11,
    name: "Alibaug",
    location: "Alibaug",
    position: [18.6414, 72.8722],
    category: "Maharashtra",
    description:
      "Comfortable cab travel for beach holidays, resort stays, family picnics and coastal sightseeing.",
    icon: "fa-water",
    color: "#24558a",
  },
  {
    id: 12,
    name: "Matheran",
    location: "Matheran",
    position: [18.9934, 73.2729],
    category: "Maharashtra",
    description:
      "Plan a relaxing hill station getaway with cab transportation to the permitted vehicle drop-off point near Matheran.",
    icon: "fa-tree",
    color: "#f59e0b",
  },
  {
    id: 13,
    name: "Satara",
    location: "Satara",
    position: [17.6805, 74.0183],
    category: "Maharashtra",
    description:
      "Explore natural landscapes, heritage forts, waterfalls and popular tourist destinations around Satara.",
    icon: "fa-mountain",
    color: "#24558a",
  },
  {
    id: 14,
    name: "Solapur",
    location: "Solapur",
    position: [17.6599, 75.9064],
    category: "Maharashtra",
    description:
      "Outstation transportation for Solapur, Akkalkot, Tuljapur and surrounding pilgrimage destinations.",
    icon: "fa-gopuram",
    color: "#f59e0b",
  },
  {
    id: 15,
    name: "Ratnagiri",
    location: "Ratnagiri",
    position: [16.9902, 73.312],
    category: "Maharashtra",
    description:
      "Discover the Konkan coastline, beautiful beaches, historical forts and peaceful coastal villages.",
    icon: "fa-umbrella-beach",
    color: "#24558a",
  },
  {
    id: 16,
    name: "Ganpatipule",
    location: "Ganpatipule",
    position: [17.1449, 73.2666],
    category: "Maharashtra",
    description:
      "Enjoy coastal holidays and Ganpati Temple darshan with convenient private cab travel.",
    icon: "fa-gopuram",
    color: "#f59e0b",
  },
  {
    id: 17,
    name: "Nagpur",
    location: "Nagpur",
    position: [21.1458, 79.0882],
    category: "Maharashtra",
    description:
      "Long-distance cab transportation for business travel, family visits and journeys across Vidarbha.",
    icon: "fa-city",
    color: "#24558a",
  },
  {
    id: 18,
    name: "Ahmednagar (Ahilyanagar)",
    location: "Ahilyanagar",
    position: [19.0948, 74.748],
    category: "Maharashtra",
    description:
      "Convenient intercity travel for religious visits, industrial locations and personal journeys.",
    icon: "fa-route",
    color: "#f59e0b",
  },
  {
    id: 19,
    name: "Dhule",
    location: "Dhule",
    position: [20.9042, 74.7749],
    category: "Maharashtra",
    description:
      "Private outstation cab services for family trips, commercial visits and long-distance travel.",
    icon: "fa-road",
    color: "#24558a",
  },
  {
    id: 20,
    name: "Jalgaon",
    location: "Jalgaon",
    position: [21.0077, 75.5626],
    category: "Maharashtra",
    description:
      "Explore convenient cab connectivity from Mumbai to Jalgaon and nearby destinations.",
    icon: "fa-car-side",
    color: "#f59e0b",
  },
  {
    id: 21,
    name: "Sangli",
    location: "Sangli",
    position: [16.8524, 74.5815],
    category: "Maharashtra",
    description:
      "Comfortable intercity transportation for business meetings, family occasions and religious tours.",
    icon: "fa-route",
    color: "#24558a",
  },
  {
    id: 22,
    name: "Navi Mumbai",
    location: "Navi Mumbai",
    position: [19.033, 73.0297],
    category: "Mumbai Network",
    description:
      "Cab connectivity across Navi Mumbai, commercial hubs, residential areas and outstation pickup locations.",
    icon: "fa-city",
    color: "#f59e0b",
  },
  {
    id: 23,
    name: "Thane",
    location: "Thane",
    position: [19.2183, 72.9781],
    category: "Mumbai Network",
    description:
      "Convenient pickup and drop services for Thane residents travelling across Maharashtra and beyond.",
    icon: "fa-building",
    color: "#24558a",
  },
  {
    id: 24,
    name: "Panvel",
    location: "Panvel",
    position: [18.9894, 73.1175],
    category: "Mumbai Network",
    description:
      "Flexible cab services for airport connectivity, local pickup and outstation journeys from Panvel.",
    icon: "fa-plane",
    color: "#f59e0b",
  },
  {
    id: 25,
    name: "Surat",
    location: "Surat",
    position: [21.1702, 72.8311],
    category: "Pan India",
    description:
      "Mumbai to Surat cab transportation for business travel, family visits and interstate journeys.",
    icon: "fa-city",
    color: "#24558a",
  },
  {
    id: 26,
    name: "Ahmedabad",
    location: "Ahmedabad",
    position: [23.0225, 72.5714],
    category: "Pan India",
    description:
      "Convenient long-distance cab travel between Mumbai and Ahmedabad for personal and corporate requirements.",
    icon: "fa-building",
    color: "#f59e0b",
  },
  {
    id: 27,
    name: "Hyderabad",
    location: "Hyderabad",
    position: [17.385, 78.4867],
    category: "Pan India",
    description:
      "Interstate cab transportation for corporate trips, sightseeing and family travel to Hyderabad.",
    icon: "fa-landmark",
    color: "#24558a",
  },
  {
    id: 28,
    name: "Bangalore",
    location: "Bengaluru",
    position: [12.9716, 77.5946],
    category: "Pan India",
    description:
      "Long-distance cab services from Mumbai to Bangalore for business travel and extended holidays.",
    icon: "fa-city",
    color: "#f59e0b",
  },
  {
    id: 29,
    name: "Indore",
    location: "Indore",
    position: [22.7196, 75.8577],
    category: "Pan India",
    description:
      "Plan comfortable interstate journeys to Indore for family visits, commercial travel and sightseeing.",
    icon: "fa-route",
    color: "#24558a",
  },
  {
    id: 30,
    name: "Ujjain",
    location: "Ujjain",
    position: [23.1765, 75.7885],
    category: "Pan India",
    description:
      "Travel to Mahakaleshwar Jyotirlinga and popular religious attractions with private cab transportation.",
    icon: "fa-gopuram",
    color: "#f59e0b",
  },
];

/* =========================================
   NETWORK FILTERS
========================================= */

const categories = [
  {
    name: "All Destinations",
    icon: "fa-globe-asia",
  },
  {
    name: "Mumbai Network",
    icon: "fa-city",
  },
  {
    name: "Maharashtra",
    icon: "fa-map-marked-alt",
  },
  {
    name: "Pan India",
    icon: "fa-route",
  },
];

/* =========================================
   CUSTOM MAP MARKERS
========================================= */

const createMarkerIcon = (isActive, isMumbai) => {
  return L.divIcon({
    className: "dk-network-custom-marker",
    html: `
      <div class="dk-network-pin
        ${isActive ? "dk-network-pin-active" : ""}
        ${isMumbai ? "dk-network-pin-hub" : ""}">
        <i class="fas ${
          isMumbai ? "fa-car-side" : "fa-map-marker-alt"
        }"></i>
      </div>
    `,
    iconSize: [34, 34],
    iconAnchor: [17, 17],
    popupAnchor: [0, -20],
  });
};

/* =========================================
   MAP CONTROLLER
========================================= */

const MapController = ({ selectedCity, activeCategory }) => {
  const map = useMap();

  React.useEffect(() => {
    if (selectedCity) {
      map.flyTo(selectedCity.position, 9, {
        duration: 1.2,
      });
    } else if (activeCategory === "Mumbai Network") {
      map.flyTo([19.1, 73.02], 10, {
        duration: 1.2,
      });
    } else if (activeCategory === "Pan India") {
      map.flyTo([19.5, 76.5], 5, {
        duration: 1.2,
      });
    } else {
      map.flyTo([18.9, 75.1], 6, {
        duration: 1.2,
      });
    }
  }, [map, selectedCity, activeCategory]);

  return null;
};

/* =========================================
   MAIN COMPONENT
========================================= */

const OurNetwork = () => {
  const [activeCategory, setActiveCategory] =
    useState("All Destinations");

  const [selectedCity, setSelectedCity] = useState(null);
  const [search, setSearch] = useState("");
  const [showAll, setShowAll] = useState(false);

  /* FILTER DESTINATIONS */

  const filteredCities = networkData.filter((city) => {
    const categoryMatch =
      activeCategory === "All Destinations" ||
      city.category === activeCategory;

    const searchText = search.toLowerCase().trim();

    const searchMatch =
      city.name.toLowerCase().includes(searchText) ||
      city.location.toLowerCase().includes(searchText) ||
      city.category.toLowerCase().includes(searchText);

    return categoryMatch && searchMatch;
  });

  const visibleCities = showAll
    ? filteredCities
    : filteredCities.slice(0, 12);

  /* CHANGE CATEGORY */

  const handleCategoryChange = (category) => {
    setActiveCategory(category);
    setSelectedCity(null);
    setShowAll(false);
    setSearch("");
  };

  /* WHATSAPP ENQUIRY */

  const getWhatsAppUrl = (destination) => {
    const message = [
      `Hello ${COMPANY_NAME},`,
      "",
      "I would like to enquire about your cab service.",
      "",
      "Pickup Location: Mumbai",
      `Destination: ${destination}`,
      "",
      "Please share vehicle availability,",
      "travel charges and booking details.",
      "",
      "Thank you!",
    ].join("\n");

    return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
      message
    )}`;
  };

  return (


         <>
         
         <section className="vir-breadcrumb-hero">
        <div className="vir-breadcrumb-container">
          <div className="vir-breadcrumb-content">
            <span className="vir-breadcrumb-label">
              DK Tours & Travels
            </span>

            <h1>Our Network</h1>
          </div>
        </div>

        <div className="vir-breadcrumb-bottom-line" />
      </section>

    <section className="dk-network-section">
      <div className="container">

        {/* SECTION HEADING */}

        <div className="dk-network-heading">

          <span className="dk-network-eyebrow">
            <i className="fas fa-map-marked-alt"></i>
            DK TOURS & TRAVELS — OUR NETWORK
          </span>

          <h2>
            Connecting Mumbai to{" "}
            <span>Every Destination</span>
          </h2>

          <p>
            Discover our expanding cab service network across
            Mumbai, Pune, Maharashtra and popular destinations
            throughout India. From convenient intercity transfers
            to long-distance holidays, DK Tours & Travels helps
            you plan comfortable journeys with suitable vehicles
            and flexible travel arrangements.
          </p>

        </div>

        {/* NETWORK HIGHLIGHTS */}

        <div className="dk-network-highlights">

          <div className="dk-network-highlight">
            <div className="dk-network-highlight-icon">
              <i className="fas fa-map-marker-alt"></i>
            </div>
            <div>
              <strong>Mumbai</strong>
              <span>Primary Travel Hub</span>
            </div>
          </div>

          <div className="dk-network-highlight">
            <div className="dk-network-highlight-icon">
              <i className="fas fa-map-marked-alt"></i>
            </div>
            <div>
              <strong>{networkData.length}</strong>
              <span>Featured Network Locations</span>
            </div>
          </div>

          <div className="dk-network-highlight">
            <div className="dk-network-highlight-icon">
              <i className="fas fa-exchange-alt"></i>
            </div>
            <div>
              <strong>One Way & Round Trip</strong>
              <span>Flexible Cab Journeys</span>
            </div>
          </div>

          <div className="dk-network-highlight">
            <div className="dk-network-highlight-icon">
              <i className="fas fa-globe-asia"></i>
            </div>
            <div>
              <strong>Pan India</strong>
              <span>Interstate Travel Enquiries</span>
            </div>
          </div>

        </div>

        {/* MAP AND NETWORK INFORMATION */}

        <div className="row g-3 align-items-stretch">

          {/* INTERACTIVE MAP */}

          <div className="col-12 col-lg-8">

            <div className="dk-network-map-card">

              <div className="dk-network-map-header">

                <div>
                  <span>EXPLORE OUR CONNECTIVITY</span>
                  <h3>
                    <i className="fas fa-map"></i>
                    Our Travel Network Map
                  </h3>
                </div>

                <button
                  type="button"
                  className="dk-network-reset"
                  onClick={() =>
                    handleCategoryChange("All Destinations")
                  }
                >
                  <i className="fas fa-sync-alt"></i>
                  Reset Map
                </button>

              </div>

              <div className="dk-network-map-wrapper">

                <MapContainer
                  center={[18.9, 75.1]}
                  zoom={6}
                  minZoom={4}
                  maxZoom={18}
                  scrollWheelZoom={false}
                  className="dk-network-map"
                >

                  <TileLayer
                    attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                    url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                  />

                  <MapController
                    selectedCity={selectedCity}
                    activeCategory={activeCategory}
                  />

                  {/* MUMBAI NETWORK HUB */}

                  <CircleMarker
                    center={MUMBAI}
                    radius={24}
                    pathOptions={{
                      color: "#f59e0b",
                      fillColor: "#ffbf00",
                      fillOpacity: 0.25,
                      weight: 2,
                    }}
                  />

                  <Marker
                    position={MUMBAI}
                    icon={createMarkerIcon(
                      selectedCity?.id === 1,
                      true
                    )}
                    eventHandlers={{
                      click: () =>
                        setSelectedCity(networkData[0]),
                    }}
                  >
                    <Popup>
                      <div className="dk-network-popup">
                        <span>PRIMARY NETWORK HUB</span>
                        <h4>Mumbai</h4>
                        <p>
                          DK Tours & Travels — Mumbai
                          outstation and interstate cab services.
                        </p>
                      </div>
                    </Popup>
                  </Marker>

                  {/* ROUTE CONNECTIONS */}

                  {filteredCities
                    .filter((city) => city.id !== 1)
                    .map((city) => (
                      <Polyline
                        key={`route-${city.id}`}
                        positions={[
                          MUMBAI,
                          city.position,
                        ]}
                        className="dk-network-route-line"
                        pathOptions={{
                          color:
                            selectedCity?.id === city.id
                              ? "#102c50"
                              : "#e5a000",
                          weight:
                            selectedCity?.id === city.id
                              ? 4
                              : 2,
                          opacity:
                            selectedCity &&
                            selectedCity.id !== city.id
                              ? 0.25
                              : 0.8,
                          dashArray: "7 9",
                        }}
                      />
                    ))}

                  {/* DESTINATION MARKERS */}

                  {filteredCities
                    .filter((city) => city.id !== 1)
                    .map((city) => (

                      <Marker
                        key={city.id}
                        position={city.position}
                        icon={createMarkerIcon(
                          selectedCity?.id === city.id,
                          false
                        )}
                        eventHandlers={{
                          click: () => setSelectedCity(city),
                        }}
                      >

                        <Popup>
                          <div className="dk-network-popup">

                            <span>{city.category}</span>

                            <h4>{city.name}</h4>

                            <p>{city.description}</p>

                            <a
                              href={getWhatsAppUrl(city.name)}
                              target="_blank"
                              rel="noopener noreferrer"
                            >
                              <i className="fab fa-whatsapp"></i>
                              Cab Enquiry
                            </a>

                          </div>
                        </Popup>

                      </Marker>

                    ))}

                </MapContainer>

              </div>

              {/* MAP LEGEND */}

              <div className="dk-network-map-legend">

                <span>
                  <i className="dk-legend-hub"></i>
                  Mumbai Hub
                </span>

                <span>
                  <i className="dk-legend-city"></i>
                  Network Destination
                </span>

                <span>
                  <i className="dk-legend-route"></i>
                  Travel Connectivity
                </span>

              </div>

              <p className="dk-network-map-note">
                Network lines represent destination connectivity,
                not actual driving routes.
              </p>

            </div>

          </div>

          {/* RIGHT SIDE NETWORK CARD */}

          <div className="col-12 col-lg-4">

            <aside className="dk-network-info">

              <div className="dk-network-info-pattern"></div>

              <div className="dk-network-info-icon">
                <i
                  className={`fas ${
                    selectedCity
                      ? selectedCity.icon
                      : "fa-globe-asia"
                  }`}
                ></i>
              </div>

              <span className="dk-network-info-label">
                {selectedCity
                  ? selectedCity.category
                  : "YOUR JOURNEY, OUR NETWORK"}
              </span>

              <h3>
                {selectedCity
                  ? selectedCity.name
                  : "Mumbai to Pan India Cab Services"}
              </h3>

              <p>
                {selectedCity
                  ? selectedCity.description
                  : "Travel beyond city boundaries with DK Tours & Travels. Our Mumbai-based travel network connects popular cities, pilgrimage destinations, hill stations, coastal regions and major business hubs across India."}
              </p>

              <div className="dk-network-info-divider"></div>

              <h4>Our Travel Connectivity</h4>

              <div className="dk-network-info-list">

                <div>
                  <i className="fas fa-check-circle"></i>
                  Mumbai Outstation Cab Services
                </div>

                <div>
                  <i className="fas fa-check-circle"></i>
                  Mumbai – Pune – Mumbai Cabs
                </div>

                <div>
                  <i className="fas fa-check-circle"></i>
                  Maharashtra Tour Packages
                </div>

                <div>
                  <i className="fas fa-check-circle"></i>
                  Airport & Corporate Transfers
                </div>

                <div>
                  <i className="fas fa-check-circle"></i>
                  Pilgrimage & Family Tours
                </div>

                <div>
                  <i className="fas fa-check-circle"></i>
                  Pan India Outstation Journeys
                </div>

              </div>

              {selectedCity?.link && (
                <a
                  href={selectedCity.link}
                  className="dk-network-details-btn"
                >
                  Explore Cab Service
                  <i className="fas fa-arrow-right"></i>
                </a>
              )}

              <a
                href={getWhatsAppUrl(
                  selectedCity
                    ? selectedCity.name
                    : "Pan India"
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="dk-network-whatsapp"
              >
                <i className="fab fa-whatsapp"></i>
                Enquire on WhatsApp
              </a>

              <a
                href={`tel:+${WHATSAPP_NUMBER}`}
                className="dk-network-phone"
              >
                <i className="fas fa-phone-alt"></i>
                {CONTACT_NUMBER}
              </a>

            </aside>

          </div>

        </div>

        {/* DESTINATIONS DIRECTORY */}

        <div className="dk-network-directory">

          <div className="dk-network-directory-heading">

            <div>

              <span>DISCOVER MORE DESTINATIONS</span>

              <h3>
                Explore Our{" "}
                <em>Popular Travel Network</em>
              </h3>

              <p>
                Select any destination to explore its location
                and cab service information on the network map.
              </p>

            </div>

            <div className="dk-network-search">

              <i className="fas fa-search"></i>

              <input
                type="search"
                placeholder="Search city or destination..."
                aria-label="Search network destinations"
                value={search}
                onChange={(e) => {
                  setSearch(e.target.value);
                  setShowAll(false);
                  setSelectedCity(null);
                }}
              />

            </div>

          </div>

          {/* CATEGORY FILTERS */}

          <div className="dk-network-filters">

            {categories.map((category) => (

              <button
                type="button"
                key={category.name}
                aria-pressed={
                  activeCategory === category.name
                }
                className={`dk-network-filter ${
                  activeCategory === category.name
                    ? "active"
                    : ""
                }`}
                onClick={() =>
                  handleCategoryChange(category.name)
                }
              >

                <i className={`fas ${category.icon}`}></i>

                {category.name}

              </button>

            ))}

          </div>

          <p className="dk-network-result-count">
            Showing {visibleCities.length} of{" "}
            {filteredCities.length} destinations
          </p>

          {/* DESTINATION CARDS */}

          <div className="row g-3">

            {visibleCities.map((city) => (

              <div
                className="col-12 col-sm-6 col-lg-4"
                key={city.id}
              >

                <button
                  type="button"
                  aria-pressed={
                    selectedCity?.id === city.id
                  }
                  className={`dk-network-city-card ${
                    selectedCity?.id === city.id
                      ? "active"
                      : ""
                  }`}
                  onClick={() => {
                    setSelectedCity(city);

                    document
                      .querySelector(".dk-network-map-card")
                      ?.scrollIntoView({
                        behavior: "smooth",
                        block: "center",
                      });
                  }}
                >

                  <div className="dk-network-city-icon">
                    <i className={`fas ${city.icon}`}></i>
                  </div>

                  <div className="dk-network-city-content">
                    <strong>{city.name}</strong>
                    <span>{city.category}</span>
                  </div>

                  <div className="dk-network-city-arrow">
                    <i className="fas fa-arrow-right"></i>
                  </div>

                </button>

              </div>

            ))}

          </div>

          {/* NO SEARCH RESULTS */}

          {filteredCities.length === 0 && (

            <div className="dk-network-empty">

              <i className="fas fa-search-location"></i>

              <h4>No matching destinations found</h4>

              <p>
                Try another city name or select a different
                network category.
              </p>

              <button
                type="button"
                onClick={() =>
                  handleCategoryChange("All Destinations")
                }
              >
                View All Destinations
              </button>

            </div>

          )}

          {/* SHOW MORE BUTTON */}

          {filteredCities.length > 12 && (

            <div className="dk-network-more">

              <button
                type="button"
                onClick={() => setShowAll(!showAll)}
              >

                <i
                  className={`fas ${
                    showAll
                      ? "fa-minus-circle"
                      : "fa-plus-circle"
                  }`}
                ></i>

                {showAll
                  ? "Show Less Destinations"
                  : "Explore More Destinations"}

                <i
                  className={`fas ${
                    showAll
                      ? "fa-chevron-up"
                      : "fa-chevron-down"
                  }`}
                ></i>

              </button>

            </div>

          )}

        </div>

        {/* PAN INDIA BOTTOM BANNER */}

        <div className="dk-network-bottom-banner">

          <div className="dk-network-banner-icon">
            <i className="fas fa-route"></i>
          </div>

          <div className="dk-network-banner-content">

            <span>BEYOND MAHARASHTRA</span>

            <h3>
              Mumbai to Pan India Cab Services
            </h3>

            <p>
              Planning a journey to another city? Connect with
              DK Tours & Travels for customised outstation cab
              bookings, interstate transportation, corporate
              travel and multi-destination tour requirements
              across India.
            </p>

          </div>

          <a
            href={getWhatsAppUrl("Pan India")}
            target="_blank"
            rel="noopener noreferrer"
          >
            <i className="fab fa-whatsapp"></i>
            Plan Your Journey
            <i className="fas fa-arrow-right"></i>
          </a>

        </div>

      </div>
    </section>
         </>
  );
};

export default OurNetwork;
