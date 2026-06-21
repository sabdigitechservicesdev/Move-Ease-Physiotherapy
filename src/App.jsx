import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import DoctorProfile from './components/DoctorProfile';
import Services from './components/Services';
import WhyChooseUs from './components/WhyChooseUs';
import AreasServed from './components/AreasServed';
import Contact from './components/Contact';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-slate-50 flex flex-col w-full overflow-x-hidden">
      {/* Floating Glassmorphic Header */}
      <Header />

      {/* Main Single-Page Sections */}
      <main className="flex-grow">
        <Hero />
        <div className="max-w-none">
          <DoctorProfile />
          <About />
          <Services />
          <WhyChooseUs />
          <AreasServed />
          <Contact />
        </div>
      </main>

      {/* Sleek footer */}
      <Footer />
    </div>
  );
}

export default App;
