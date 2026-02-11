import React from 'react';
import Navbar from './components/Navbar';
import TrustSection from './components/TrustSection';
import CumaSofralari from './components/CumaSofralari';
import ZakatFidye from './components/ZakatFidye';
import SofraKurHorizontal from './components/SofraKurHorizontal';
import FitreCalculator from './components/FitreCalculator';
import InfoSection from './components/InfoSection';
import FAQ from './components/FAQ';
import FooterCTA from './components/FooterCTA';

const App: React.FC = () => {
  return (
    <div className="min-h-screen flex flex-col font-sans">
      <Navbar />
      <main className="flex-grow">
        {/* En başa attığınız Cuma Sofraları kartları */}
        <CumaSofralari />

        {/* Yatay Sofra Kur Kartı (Zekat ve Fidye'nin üstüne taşındı) */}
        <SofraKurHorizontal />

        {/* Zekat (Popup) ve Fidye (Input) Yan Yana */}
        <ZakatFidye />

        {/* Güven ve Doğrulama */}
        <TrustSection />
        
        {/* Fitre Hesaplama */}
        <FitreCalculator />
        
        <InfoSection />
        <FAQ />
      </main>
      <FooterCTA />
    </div>
  );
};

export default App;