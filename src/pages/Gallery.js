
import React, { useState, useEffect, useRef } from "react";
import "./Gallery.css";


const galleryImages = [
  {
  id: 1,
  image: "/images/fleet/1.jpeg",
},
{
  id: 2,
  image: "/images/fleet/2.jpeg",
},
{
  id: 3,
  image: "/images/fleet/3.jpeg",
},
{
  id: 4,
  image: "/images/fleet/4.jpeg",
},
{
  id: 5,
  image: "/images/fleet/5.jpeg",
},
{
  id: 6,
  image: "/images/fleet/6.jpeg",
},
{
  id: 7,
  image: "/images/fleet/7.jpeg",
},
{
  id: 8,
  image: "/images/fleet/8.jpeg",
},
{
  id: 9,
  image: "/images/fleet/9.jpeg",
},
  {
    id: 1,
    image: "/images/fleet/Swift-Dzire.jpg",
    title: "Swift Dzire",
    category: "Sedan",
    description: "Comfortable Sedan Cab Service",
  },
  {
    id: 2,
    image: "/images/fleet/Ertiga.jpg",
    title: "Maruti Suzuki Ertiga",
    category: "SUV / MUV",
    description: "Spacious Family & Outstation Travel",
  },
  {
    id: 3,
    image: "/images/fleet/Toyota-Rumion.jpg",
    title: "Toyota Rumion",
    category: "SUV / MUV",
    description: "Comfortable Family & Airport Travel",
  },
  {
    id: 4,
    image: "/images/fleet/kia.jpg",
    title: "Kia Carens",
    category: "SUV / MUV",
    description: "Premium Family & Corporate Travel",
  },
  // {
  //   id: 5,
  //   image: "/images/fleet/innova.jpg",
  //   title: "Toyota Innova",
  //   category: "SUV / MUV",
  //   description: "Comfortable Family & Outstation Travel",
  // },

  {
    id: 5,
    image: "/images/fleet/Innova-Crysta.jpg",
    title: "Toyota Innova Crysta",
    category: "Premium",
    description: "Premium Executive & Family Travel",
  },
    {
  id: 6,
  image: "/images/fleet/hycross.jpeg",
  title: "Toyota Innova Hycross",
  category: "Premium SUV / MUV",
  description: "Premium Comfort & Luxury Family Travel",
},
  {
    id: 7,
    image: "/images/fleet/Tempo-Traveller.jpg",
    title: "Tempo Traveller",
    category: "Group Vehicles",
    description: "Comfortable Group Transportation",
  },
  {
    id: 8,
    image: "/images/fleet/Urbania-Bus.jpg",
    title: "Force Urbania",
    category: "Group Vehicles",
    description: "Premium Group Travel Experience",
  },
  {
    id: 9,
    image: "/images/fleet/Mini-Bus.jpg",
    title: "Mini Bus",
    category: "Group Vehicles",
    description: "Corporate & Group Tour Transportation",
  },
];


const categories = [
  "All",
  "Sedan",
  "SUV",
  "Luxury",
  "Traveller",
  "Airport",
  "Bus",
];

const Gallery = () => {
  const [activeCategory, setActiveCategory] = useState("All");
  const [activeIndex, setActiveIndex] = useState(null);

  const touchStart = useRef(0);
  const closeButtonRef = useRef(null);
  const previousFocus = useRef(null);

  const filteredImages =
    activeCategory === "All"
      ? galleryImages
      : galleryImages.filter(
          (item) => item.category === activeCategory
        );

  const totalImages = filteredImages.length;
  const isOpen = activeIndex !== null;

  const openGallery = (index) => {
    previousFocus.current = document.activeElement;
    setActiveIndex(index);
  };

  const closeGallery = () => {
    setActiveIndex(null);
  };

  const nextImage = () => {
    setActiveIndex((prev) =>
      prev === null ? null : (prev + 1) % totalImages
    );
  };

  const prevImage = () => {
    setActiveIndex((prev) =>
      prev === null
        ? null
        : (prev - 1 + totalImages) % totalImages
    );
  };

  const handleTouchStart = (e) => {
    touchStart.current = e.changedTouches[0].clientX;
  };

  const handleTouchEnd = (e) => {
    const touchEnd = e.changedTouches[0].clientX;
    const distance = touchStart.current - touchEnd;

    if (distance > 50) {
      nextImage();
    } else if (distance < -50) {
      prevImage();
    }
  };

  useEffect(() => {
    if (!isOpen) return;

    const originalOverflow = document.body.style.overflow;

    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        setActiveIndex(null);
      }

      if (e.key === "ArrowRight") {
        setActiveIndex((prev) =>
          prev === null ? null : (prev + 1) % totalImages
        );
      }

      if (e.key === "ArrowLeft") {
        setActiveIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + totalImages) % totalImages
        );
      }

      // Keep keyboard focus inside the lightbox.
      if (e.key === "Tab") {
        const dialog = document.getElementById(
          "dk-gallery-lightbox"
        );

        const elements = dialog?.querySelectorAll(
          "button:not([disabled])"
        );

        if (!elements?.length) return;

        const first = elements[0];
        const last = elements[elements.length - 1];

        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (
          !e.shiftKey &&
          document.activeElement === last
        ) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = originalOverflow;

      window.removeEventListener(
        "keydown",
        handleKeyDown
      );

      previousFocus.current?.focus();
    };
  }, [isOpen, totalImages]);

  return (
    <>
      {/* BREADCRUMB HERO */}

   <section className="vir-breadcrumb-hero">
        <div className="vir-breadcrumb-container">
          <div className="vir-breadcrumb-content">
            <span className="vir-breadcrumb-label">
              DK Tours & Travels
            </span>

            <h1>Our Gallery</h1>
          </div>
        </div>

        <div className="vir-breadcrumb-bottom-line" />
      </section>

      {/* <section className="vir-breadcrumb-hero">
        <div className="vir-breadcrumb-container">
          <div className="vir-breadcrumb-content">
            <span className="vir-breadcrumb-label">
              DK TOURS & TRAVELS
            </span>

            <h1>Our Gallery</h1>
          </div>
        </div>

        <div className="vir-breadcrumb-bottom-line" />
      </section> */}

      {/* GALLERY SECTION */}
      <section className="dk-gallery-section" id="gallery">
        <div className="container">

          {/* SECTION HEADING */}
          <div className="dk-gallery-heading">
            <span className="dk-gallery-subtitle">
              <span></span>
              EXPLORE OUR VEHICLE GALLERY
              <span></span>
            </span>

            <h2>
              Discover Our <span>Travel Fleet</span>
            </h2>

            <p>
              Explore the DK Tours & Travels vehicle gallery,
              featuring comfortable sedans, premium SUVs,
              luxury cars, Tempo Travellers, Force Urbania
              and group transportation vehicles for your
              Mumbai and Navi Mumbai journeys.
            </p>
          </div>

          {/* CATEGORY FILTER */}
          <div className="dk-gallery-filters">
            {categories.map((category) => (
              <button
                type="button"
                key={category}
                className={`dk-gallery-filter ${
                  activeCategory === category
                    ? "dk-gallery-filter-active"
                    : ""
                }`}
                aria-pressed={activeCategory === category}
                onClick={() => {
                  setActiveIndex(null);
                  setActiveCategory(category);
                }}
              >
                {category}
              </button>
            ))}
          </div>

          {/* GALLERY INFORMATION */}
          <div className="dk-gallery-toolbar">
            <div className="dk-gallery-toolbar-title">
              <span className="dk-gallery-red-dot"></span>

              {activeCategory === "All"
                ? "All Gallery Images"
                : `${activeCategory} Gallery`}
            </div>

            <span className="dk-gallery-total">
              {totalImages} Photos
            </span>
          </div>

          {/* IMAGE GRID */}
          <div className="row g-4">
            {filteredImages.map((item, index) => (
              <div
                className="col-12 col-sm-6 col-lg-4"
                key={item.id}
              >
                <article className="dk-gallery-card">
                  <button
                    type="button"
                    className="dk-gallery-image-wrap"
                    onClick={() => openGallery(index)}
                    aria-label={`View ${item.title} image`}
                  >
                    <img
                      src={item.image}
                      alt={`${item.title} - DK Tours & Travels`}
                      loading="lazy"
                      className="dk-gallery-image"
                    />

                    <span className="dk-gallery-category">
                      {item.category}
                    </span>

                    <span className="dk-gallery-overlay">
                      <span className="dk-gallery-zoom-icon">
                        <svg
                          width="26"
                          height="26"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="1.8"
                        >
                          <circle cx="10.5" cy="10.5" r="6.5" />
                          <path d="m16 16 5 5" />
                          <path d="M7.5 10.5h6" />
                          <path d="M10.5 7.5v6" />
                        </svg>
                      </span>

                      <span>View Image</span>
                    </span>
                  </button>

                  <div className="dk-gallery-card-content">
                    <div>
                      <h3>{item.title}</h3>
                      <p>{item.description}</p>
                    </div>

                    <button
                      type="button"
                      className="dk-gallery-view-btn"
                      onClick={() => openGallery(index)}
                      aria-label={`Open ${item.title}`}
                    >
                      ↗
                    </button>
                  </div>
                </article>
              </div>
            ))}
          </div>

          {/* BOTTOM CTA */}
          <div className="dk-gallery-cta">
            <div className="dk-gallery-cta-content">
              <span>YOUR JOURNEY, OUR RESPONSIBILITY</span>

              <h3>Found Your Perfect Travel Vehicle?</h3>

              <p>
                Contact DK Tours & Travels for vehicle
                availability and travel quotations.
              </p>
            </div>

            <div className="dk-gallery-cta-buttons">
              <a
                href="tel:+917498222026"
                className="dk-gallery-call-btn"
              >
                <i className="fas fa-phone-alt"></i>
                Call Now
              </a>

              <a
                href={`https://wa.me/917498222026?text=${encodeURIComponent(
                  "Hello DK Tours & Travels Team, I am interested in booking a vehicle from your gallery. Please share the details and quotation."
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="dk-gallery-whatsapp-btn"
              >
                <i className="fab fa-whatsapp"></i>
                WhatsApp
              </a>
            </div>
          </div>

        </div>
      </section>

      {/* FULL SCREEN LIGHTBOX */}
      {isOpen && filteredImages[activeIndex] && (
        <div
          className="dk-gallery-lightbox"
          id="dk-gallery-lightbox"
          role="dialog"
          aria-modal="true"
          aria-label="Vehicle image gallery"
          onClick={closeGallery}
        >
          <div
            className="dk-gallery-lightbox-content"
            onClick={(e) => e.stopPropagation()}
          >

            {/* LIGHTBOX HEADER */}
            <div className="dk-gallery-lightbox-header">
              <div className="dk-gallery-lightbox-brand">
                <span className="dk-gallery-brand-dk">
                  DK
                </span>

                <div>
                  <strong>DK Tours & Travels</strong>
                  <small>Vehicle Gallery</small>
                </div>
              </div>

              <div className="dk-gallery-lightbox-actions">
                <span
                  className="dk-gallery-counter"
                  aria-live="polite"
                >
                  {activeIndex + 1} / {totalImages}
                </span>

                <button
                  type="button"
                  className="dk-gallery-close"
                  onClick={closeGallery}
                  ref={closeButtonRef}
                  aria-label="Close gallery"
                >
                  ×
                </button>
              </div>
            </div>

            {/* MAIN SLIDER */}
            <div
              className="dk-gallery-slider"
              onTouchStart={handleTouchStart}
              onTouchEnd={handleTouchEnd}
            >
              <button
                type="button"
                className="dk-gallery-arrow dk-gallery-prev"
                onClick={prevImage}
                aria-label="Previous image"
                disabled={totalImages <= 1}
              >
                <svg
                  width="25"
                  height="25"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path d="m15 18-6-6 6-6" />
                </svg>
              </button>

              <img
                key={filteredImages[activeIndex].id}
                src={filteredImages[activeIndex].image}
                alt={filteredImages[activeIndex].title}
                className="dk-gallery-full-image"
                draggable="false"
              />

              <button
                type="button"
                className="dk-gallery-arrow dk-gallery-next"
                onClick={nextImage}
                aria-label="Next image"
                disabled={totalImages <= 1}
              >
                <svg
                  width="25"
                  height="25"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path d="m9 18 6-6-6-6" />
                </svg>
              </button>
            </div>

            {/* IMAGE CAPTION */}
            <div className="dk-gallery-caption" aria-live="polite">
              <h3>
                {filteredImages[activeIndex].title}
              </h3>

              <p>
                {filteredImages[activeIndex].description}
              </p>
            </div>

            {/* THUMBNAIL SLIDER */}
            <div className="dk-gallery-thumbnails">
              {filteredImages.map((item, index) => (
                <button
                  type="button"
                  key={item.id}
                  className={`dk-gallery-thumbnail ${
                    activeIndex === index
                      ? "dk-gallery-thumbnail-active"
                      : ""
                  }`}
                  onClick={() => setActiveIndex(index)}
                  aria-label={`View ${item.title}`}
                  aria-current={activeIndex === index}
                >
                  <img
                    src={item.image}
                    alt={item.title}
                  />
                </button>
              ))}
            </div>

          </div>
        </div>
      )}
    </>
  );
};

export default Gallery;
