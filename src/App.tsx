import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import TrustSection from './components/TrustSection';
import Services from './components/Services';
import About from './components/About';
import Gallery from './components/Gallery';
import BookingForm from './components/BookingForm';
import LocationContact from './components/LocationContact';
import Footer from './components/Footer';
import { motion } from 'motion/react';

export default function App() {
  return (
    <div className="min-h-screen bg-white selection:bg-accent selection:text-primary">
      <Navbar />
      
      <main>
        <Hero />
        
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          <TrustSection />
        </motion.div>

        <Services />
        
        <About />
        
        <Gallery />
        
        <BookingForm />
        
        <LocationContact />

        {/* Final CTA Section */}
        <section className="bg-accent section-padding text-center">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-4xl md:text-6xl font-black uppercase tracking-tighter text-primary mb-6">
              Ready for a <span className="text-white">Fresh Look?</span>
            </h2>
            <p className="text-primary/80 text-xl mb-10 font-medium">
              Join the elite circle of gentlemen who prioritize their grooming. Limited slots available today.
            </p>
            <a href="#booking" className="bg-primary text-white font-black py-5 px-12 rounded-2xl text-xl uppercase tracking-widest hover:scale-105 transition-transform shadow-2xl inline-block">
              Book Your Cut Now
            </a>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
