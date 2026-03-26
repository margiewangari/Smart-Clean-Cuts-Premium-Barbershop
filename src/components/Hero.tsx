import React from 'react';
import { motion } from 'motion/react';
import { MapPin, Clock, Star, ChevronRight } from 'lucide-react';
import { LOCATION, OPENING_HOURS } from '../constants';

const Hero = () => {
  return (
    <section className="relative h-screen w-full flex items-center overflow-hidden bg-primary">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1503951914875-452162b0f3f1?q=80&w=2070&auto=format&fit=crop"
          alt="Barber Shop Interior"
          className="w-full h-full object-cover opacity-40"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-primary via-primary/60 to-transparent" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 w-full">
        <div className="max-w-2xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="flex items-center gap-2 mb-6">
              <div className="flex text-accent">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={16} fill="currentColor" />
                ))}
              </div>
              <span className="text-white/80 text-sm font-bold tracking-widest uppercase">
                Trusted by 500+ Happy Clients
              </span>
            </div>

            <h1 className="text-6xl md:text-8xl font-black text-white leading-[0.9] tracking-tighter uppercase mb-6">
              Sharp Cuts.<br />
              <span className="text-accent">Smart Style.</span>
            </h1>

            <p className="text-xl text-white/70 mb-10 leading-relaxed max-w-lg">
              Premium grooming experience tailored for you. We don't just cut hair; we craft confidence.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <a href="#booking" className="btn-primary flex items-center justify-center gap-2 group">
                Book Now
                <ChevronRight className="group-hover:translate-x-1 transition-transform" />
              </a>
              <a href="#services" className="btn-secondary flex items-center justify-center">
                View Services
              </a>
            </div>

            <div className="mt-16 grid grid-cols-1 md:grid-cols-2 gap-6 border-t border-white/10 pt-8">
              <div className="flex items-start gap-4">
                <div className="bg-accent/10 p-3 rounded-full">
                  <MapPin className="text-accent" size={24} />
                </div>
                <div>
                  <p className="text-white/50 text-xs uppercase tracking-widest font-bold mb-1">Our Location</p>
                  <p className="text-white font-medium">{LOCATION}</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="bg-accent/10 p-3 rounded-full">
                  <Clock className="text-accent" size={24} />
                </div>
                <div>
                  <p className="text-white/50 text-xs uppercase tracking-widest font-bold mb-1">Opening Hours</p>
                  <p className="text-white font-medium">{OPENING_HOURS}</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Floating Badge for Mobile Conversion */}
      <div className="fixed bottom-6 right-6 z-40 md:hidden">
        <a
          href="#booking"
          className="bg-accent text-primary p-4 rounded-full shadow-2xl flex items-center justify-center animate-bounce"
        >
          <Star size={24} fill="currentColor" />
        </a>
      </div>
    </section>
  );
};

export default Hero;
