
import React from "react";

import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Navigation } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";

const testimonials = [
  {
    id: 1,
    description:
      "Our Mumbai to Bhimashankar trip with DK Tours & Travels was a wonderful experience. The cab was clean and comfortable, and the driver was polite and familiar with the route. We completed our Jyotirlinga Darshan without any inconvenience. A great choice for family pilgrimage tours.",
    users: [
      "user-1.jpeg",
      "user-2.png",
      "user-3.png",
      "user-4.jpeg",
    ],
    name: "Mr. Prashant Deshmukh",
    designation: "Bhimashankar Trip, Navi Mumbai",
  },
  {
    id: 2,
    description:
      "Travelling from Mumbai to Lonavala with DK Tours & Travels made our weekend memorable. The booking process was simple, the vehicle arrived on time, and the entire journey was comfortable. We enjoyed sightseeing without worrying about transportation.",
    users: [
      "user-3.png",
      "user-4.jpeg",
      "user-1.jpeg",
      "user-2.png",
    ],
    name: "Miss. Snehal Patil",
    designation: "Weekend Trip, Thane",
  },
  {
    id: 3,
    description:
      "DK Tours & Travels arranged an Innova Crysta for our Ashtavinayak Darshan from Mumbai. The driver managed the temple visits conveniently and gave us sufficient time at every destination. My family appreciated the comfortable seating and smooth travel arrangements.",
    users: [
      "user-2.png",
      "user-1.jpeg",
      "user-3.png",
      "user-4.jpeg",
    ],
    name: "Mrs. Vaishali Jadhav",
    designation: "Ashtavinayak Darshan, Mumbai",
  },
  {
    id: 4,
    description:
      "For my early morning airport transfer, I booked a cab through DK Tours & Travels. The driver reached my location on time and helped with the luggage. The journey was smooth, and the booking team communicated the charges clearly. A convenient airport cab experience.",
    users: [
      "user-4.jpeg",
      "user-2.png",
      "user-1.jpeg",
      "user-3.png",
    ],
    name: "Mr. Sandeep Kulkarni",
    designation: "Airport Transfer, Kopar Khairane",
  },
  {
    id: 5,
    description:
      "Visiting the five Jyotirlinga temples in Maharashtra was a special experience for our family. DK Tours & Travels provided a spacious vehicle and an experienced driver for the multi-day journey. The flexible travel schedule made our pilgrimage comfortable and enjoyable.",
    users: [
      "user-1.jpeg",
      "user-3.png",
      "user-4.jpeg",
      "user-2.png",
    ],
    name: "Mrs. Madhuri Shinde",
    designation: "5 Jyotirlinga Tour, Panvel",
  },
  {
    id: 6,
    description:
      "Business travel between Mumbai and Pune became much easier with DK Tours & Travels. I appreciated the professional driver, comfortable vehicle and convenient doorstep pickup. Their cab rental service is suitable for corporate meetings and regular outstation travel.",
    users: [
      "user-2.png",
      "user-4.jpeg",
      "user-3.png",
      "user-1.jpeg",
    ],
    name: "Mr. Nikhil Pawar",
    designation: "Corporate Traveller, Vashi",
  },
];

const TestimonialSection = () => {
  return (
    <section className="testimonial-area top-padding">
      <div className="container">

        {/* Section Title */}
        <div className="row justify-content-center">
          <div className="col-xl-9 col-lg-9">
            <div className="section-title mx-auto text-center">

              <span className="highlights">
                Travel Experiences
              </span>

              <h4 className="title">
                Travel Experiences With DK Tours & Travels
              </h4>

              <p className="pera mt-3">
                Explore sample travel experiences covering
                Mumbai outstation cab services, airport
                transfers, spiritual tours, corporate travel
                and family holiday trips.
              </p>

            </div>
          </div>
        </div>

        {/* Testimonial Content */}
        <div className="row g-0">

          {/* Left Side - Swiper */}
          <div className="col-lg-6">

            <Swiper
              modules={[Autoplay, Navigation]}
              className="h-calc testimonialTwo-active"
              slidesPerView={1}
              spaceBetween={20}
              loop={true}
              speed={800}
              autoplay={{
                delay: 4000,
                disableOnInteraction: false,
                pauseOnMouseEnter: true,
              }}
              navigation={{
                nextEl: ".testimonial-next",
                prevEl: ".testimonial-prev",
              }}
            >
              {testimonials.map((item) => (
                <SwiperSlide key={item.id}>

                  <div className="testimonial-card-two h-calc">

                 

                    {/* Body */}
                    <div className="testimonial-body">
                      <p className="pera">
                        {item.description}
                      </p>
                    </div>

                    {/* Footer */}
                    <div className="testimonial-footer">
                      <div className="all-user">

                       

                        <div className="user-info">

                          <p className="name">
                            {item.name}
                          </p>

                       
                        </div>
                       
                      </div>
                       <br/>
   <p className="designation">
                            {item.designation}
                          </p>

                    </div>

                  </div>

                </SwiperSlide>
              ))}

            </Swiper>

            {/* Navigation Buttons */}

            {/* 
            <div className="swiper-button-next testimonial-next">
              <i className="ri-arrow-right-line"></i>
            </div>

            <div className="swiper-button-prev testimonial-prev">
              <i className="ri-arrow-left-line"></i>
            </div>
            */}

          </div>

          {/* Right Side - Banner */}
          <div className="col-lg-6">

            <div className="testimonial-banner d-none d-lg-block">

              <img
                src="/images/fleet/5.jpeg"
                alt="DK Tours & Travels Mumbai Outstation Cab Service"
                loading="lazy"
              />

            </div>

          </div>

        </div>

      </div>
    </section>
  );
};

export default TestimonialSection;
