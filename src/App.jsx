import React from 'react';
import './App.css';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Dashboard from './Components/Dashboard.jsx';
import Header from './Components/Header/Header.jsx';
import Footer from './Components/Footer/Footer.jsx';
import AboutMain from './Components/About/AboutMain.jsx';
import EducationMain from './Components/EducationSys/EducationMain.jsx';
import MarraigeMain from './Components/MarraigeAss/MarraigeMain.jsx';
import Cultural from './Components/Cultural/Cultural.jsx';
import EmergencyMain from './Components/EmerGency Relief/EmergencyMain.jsx';
import DonateMain from './Components/Donate/DonateMain.jsx';
import PartnerMain from './Components/PartnerWIthUs/PartnerMain.jsx';
import FinancailsMain from './Components/Financial/FinancailsMain.jsx';
import PoliciesMain from './Components/Policies/PoliciesMain.jsx';
import MediaMain from './Components/Media/MediaMain.jsx';
import Contact from './Components/COntact/Contact.jsx';
import ScrollToTop from './Components/ScrollUp/ScrollToTop.jsx';

function App() {
  return (
    <>
    <BrowserRouter>
      <Header />

      {/* Yaha ScrollToTop lagana hoga taki har route change pe page top pe aaye */}
      <ScrollToTop />

      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/About" element={<AboutMain />} />
        <Route path="/Education" element={<EducationMain />} />
        <Route path="/Marriage" element={<MarraigeMain />} />
        <Route path="/Culrtural" element={<Cultural />} />
        <Route path="/Emergency" element={<EmergencyMain />} />
        <Route path="/Donate" element={<DonateMain />} />
        <Route path="/Partner" element={<PartnerMain />} />
        <Route path="/Financails" element={<FinancailsMain />} />
        <Route path="/Policies" element={<PoliciesMain />} />
        <Route path="/Media" element={<MediaMain />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>

      <Footer />
    </BrowserRouter>
  </>
  );
}

export default App;
