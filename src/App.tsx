import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import ScrollToTop from './components/ScrollToTop';
import CookieBanner from './components/CookieBanner';
import Home from './pages/Home';
import Solutions from './pages/Solutions';
import HowItWorks from './pages/HowItWorks';
import Contact from './pages/Contact';
import Industries from './pages/Industries';
import Technology from './pages/Technology';
import Projects from './pages/Projects';
import Resources from './pages/Resources';
import EdelweissAlpineCoaster from './pages/projects/EdelweissAlpineCoaster';
import TitlisCliffWalk from './pages/projects/TitlisCliffWalk';
import Plose from './pages/projects/Plose';
import OnrideCAM from './pages/solutions/OnrideCAM';
import EASYcam from './pages/solutions/EASYcam';
import PhotoPoint from './pages/solutions/PhotoPoint';
import SBKiosk from './pages/solutions/SBKiosk';
import AutomatedRidePhotos from './pages/resources/AutomatedRidePhotos';
import SensorFreeVsSensorBased from './pages/resources/SensorFreeVsSensorBased';
import DesigningProfitablePhotoPoint from './pages/resources/DesigningProfitablePhotoPoint';
import KioskUX from './pages/resources/KioskUX';
import PreparingAttractionInstall from './pages/resources/PreparingAttractionInstall';
import SEO from './components/SEO';
import Impressum from './pages/Impressum';
import Datenschutz from './pages/Datenschutz';

function App() {

  return (
    <Router>
      <ScrollToTop />
      <div className="min-h-screen bg-white">
        <Header />
        <main>
          <Routes>
            <Route path="/" element={<><SEO title="Sensor-Free Attraction Photo Systems | Liftpictures" description="Leading seamless attraction photo solutions since 2006. Sensor-free amusement photography systems for theme parks worldwide. Boost revenue, delight guests." /><Home /></>} />
            <Route path="/sensor-free-photo-systems" element={<><SEO title="Sensor-Free Photo Systems for Attractions | Liftpictures Solutions" description="Professional sensor-free amusement photography systems. Automatic coaster photo capture technology for theme parks. Easy installation, robust performance." /><Solutions /></>} />
            <Route path="/industries" element={<><SEO title="Industries | Liftpictures – Sensor-Free Attraction Photo Systems" description="Automated onride photo solutions for alpine coasters, rollercoasters, waterparks, ski resorts, scenic photo points, and events. Robust hardware, real-time processing, turnkey integration." /><Industries /></>} />
            <Route path="/technology" element={<><SEO title="Technology | Cameras, Processing, Software & Support" description="Weather-sealed cameras, industrial PCs, real-time processing, automated QA, guest portals and analytics—engineered for theme park reliability." /><Technology /></>} />
            <Route path="/projects" element={<><SEO title="Projects & Case Studies | Liftpictures" description="See how attractions worldwide use Liftpictures photo systems to increase revenue and guest satisfaction." /><Projects /></>} />
            <Route path="/resources" element={<><SEO title="Resources & Insights | Liftpictures" description="Expert insights on attraction photography, revenue optimization, and operational best practices for theme park operators." /><Resources /></>} />
            <Route path="/projects/edelweiss-alpine-coaster" element={<><SEO title="Edelweiss Alpine Coaster Case Study | Liftpictures" description="Automated onride photos for alpine coaster with sensor-free capture system and weather-resistant housing." /><EdelweissAlpineCoaster /></>} />
            <Route path="/projects/titlis-cliff-walk" element={<><SEO title="Titlis Cliff Walk Case Study | Liftpictures" description="Scenic photo point at altitude with winter-ready housings and branded output for mountain viewpoint." /><TitlisCliffWalk /></>} />
            <Route path="/projects/plose" element={<><SEO title="Plose Mountain Case Study | Liftpictures" description="Winter attraction photo system with heated enclosures and multilingual UI for mountain operations." /><Plose /></>} />
            <Route path="/solutions/onridecam" element={<><SEO title="OnrideCAM | Automated Onride Photo System" description="Sensor-free timing, robust cameras and real-time processing deliver reliable capture on any track." /><OnrideCAM /></>} />
            <Route path="/solutions/easycam" element={<><SEO title="EASYcam | Compact Photo System for Smaller Attractions" description="Single-camera kit with quick mount installation and optional kiosk integration for smaller rides." /><EASYcam /></>} />
            <Route path="/solutions/photopoint" element={<><SEO title="PhotoPoint | Scenic & Fixed-Location Photo System" description="Remote trigger, branded overlays, and instant delivery for scenic viewpoints and observation decks." /><PhotoPoint /></>} />
            <Route path="/solutions/sb-kiosk" element={<><SEO title="SB-Kiosk | Self-Service Photo Sales Terminal" description="Multi-language, cashless ready self-service kiosk with queue-optimized layouts for fast photo sales." /><SBKiosk /></>} />
            <Route path="/how-it-works" element={<><SEO title="How Our Photo Systems Work | Liftpictures Technology" description="Learn how our automatic coaster photo capture works: 1. Camera captures ride moments 2. Processing software tags photos 3. Guests access instantly" /><HowItWorks /></>} />
            <Route path="/contact" element={<><SEO title="Get Quote - Photo System Integration | Contact Liftpictures" description="Request a quote for efficient souvenir photo tech. Photo system integration for theme parks worldwide. International projects welcome." /><Contact /></>} />
            <Route path="/resources/automated-ride-photos-increase-spending" element={<AutomatedRidePhotos />} />
            <Route path="/resources/sensor-free-vs-sensor-based-comparison" element={<SensorFreeVsSensorBased />} />
            <Route path="/resources/designing-profitable-scenic-photopoint" element={<DesigningProfitablePhotoPoint />} />
            <Route path="/resources/kiosk-ux-faster-queues-higher-conversion" element={<KioskUX />} />
            <Route path="/resources/preparing-attraction-photo-system-install" element={<PreparingAttractionInstall />} />
            <Route path="/impressum" element={<Impressum />} />
            <Route path="/datenschutz" element={<Datenschutz />} />
          </Routes>
        </main>
        <Footer />
        <CookieBanner />
      </div>
    </Router>
  );
}

export default App;