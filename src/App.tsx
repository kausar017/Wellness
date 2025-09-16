import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './pages/Home';
import About from './pages/About';
import OurStory from './pages/OurStory';
import MissionValues from './pages/MissionValues';
import WhySenseOfSiam from './pages/WhySenseOfSiam';
import Products from './pages/Products';
import Skincare from './pages/Skincare';
import SpaBodyCare from './pages/SpaBodyCare';
import HeroCollection from './pages/HeroCollection';
import StarterKitsTravel from './pages/StarterKitsTravel';
import BusinessOpportunity from './pages/BusinessOpportunity';
import HowItWorks from './pages/HowItWorks';
import JoinCommunity from './pages/JoinCommunity';
import SuccessStories from './pages/SuccessStories';
import FAQ from './pages/FAQ';
import WellnessLifestyle from './pages/WellnessLifestyle';
import SkincareRituals from './pages/SkincareRituals';
import ThaiWellnessTips from './pages/ThaiWellnessTips';
import SelfCareAtHome from './pages/SelfCareAtHome';
import Testimonials from './pages/Testimonials';
import Contact from './pages/Contact';
import GeneralInquiry from './pages/GeneralInquiry';
import DistributorSupport from './pages/DistributorSupport';
import BusinessInquiry from './pages/BusinessInquiry';

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-white">
        <Header />
        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/our-story" element={<OurStory />} />
            <Route path="/mission-values" element={<MissionValues />} />
            <Route path="/why-sense-of-siam" element={<WhySenseOfSiam />} />
            <Route path="/products" element={<Products />} />
            <Route path="/skincare" element={<Skincare />} />
            <Route path="/spa-body-care" element={<SpaBodyCare />} />
            <Route path="/hero-collection" element={<HeroCollection />} />
            <Route path="/starter-kits-travel" element={<StarterKitsTravel />} />
            <Route path="/business-opportunity" element={<BusinessOpportunity />} />
            <Route path="/how-it-works" element={<HowItWorks />} />
            <Route path="/join-community" element={<JoinCommunity />} />
            <Route path="/success-stories" element={<SuccessStories />} />
            <Route path="/faq" element={<FAQ />} />
            <Route path="/wellness-lifestyle" element={<WellnessLifestyle />} />
            <Route path="/skincare-rituals" element={<SkincareRituals />} />
            <Route path="/thai-wellness-tips" element={<ThaiWellnessTips />} />
            <Route path="/self-care-at-home" element={<SelfCareAtHome />} />
            <Route path="/testimonials" element={<Testimonials />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/general-inquiry" element={<GeneralInquiry />} />
            <Route path="/distributor-support" element={<DistributorSupport />} />
            <Route path="/business-inquiry" element={<BusinessInquiry />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;