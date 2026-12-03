import React from 'react';
// import Carousel from './Carousel';
import WhySection from '../pages/WhySection';
import SpecialOffers from '../pages/SpecialOffers.js';
import AboutArea from '../pages/AboutArea.js';
import DestinationSection from '../pages/DestinationSection.js.js';
import AboutSection from '../pages/AboutSection.js';
import PopularPackages from '../pages/PopularPackages.js';
import PlatformSection from '../pages/PlatformSection.js';
import TestimonialSection from '../pages/TestimonialSection.js';
import NewsSection from '../pages/NewsSection.js';
import VideoSlider from './VideoSlider.js';


const HeroSection = () => {
  
  return (

    <div className="th-hero-wrapper hero-1" id="hero">
              {/* <Carousel/> */}
              <VideoSlider/>
              <WhySection/>
              <SpecialOffers/>
              <AboutArea/>
              <DestinationSection/>
              <AboutSection/>
              <PopularPackages/>
              <PlatformSection/>
              <TestimonialSection/>
              <NewsSection/>
    </div>
  );
};

export default HeroSection;
