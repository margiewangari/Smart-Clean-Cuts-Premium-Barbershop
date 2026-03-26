import React from 'react';
import { motion } from 'motion/react';
import { Star, Quote } from 'lucide-react';
import { TESTIMONIALS } from '../constants';

const TrustSection = () => {
  return (
    <section className="bg-white section-padding overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
          <div className="max-w-xl">
            <h2 className="text-4xl md:text-5xl font-black tracking-tighter uppercase mb-4">
              What Our <span className="text-accent">Clients Say</span>
            </h2>
            <p className="text-gray-600 text-lg">
              Join the hundreds of satisfied gentlemen who trust Smart Cuts for their grooming needs.
            </p>
          </div>
          <div className="bg-primary text-white p-6 rounded-2xl flex items-center gap-6 shadow-xl">
            <div className="text-center">
              <p className="text-4xl font-black text-accent leading-none">500+</p>
              <p className="text-[10px] uppercase font-bold tracking-widest opacity-60">Happy Clients</p>
            </div>
            <div className="w-px h-12 bg-white/20" />
            <div className="text-center">
              <p className="text-4xl font-black text-accent leading-none">4.9</p>
              <p className="text-[10px] uppercase font-bold tracking-widest opacity-60">Avg Rating</p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {TESTIMONIALS.map((t, index) => (
            <motion.div
              key={t.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-gray-50 p-8 rounded-3xl relative"
            >
              <Quote className="absolute top-6 right-8 text-accent/20" size={48} />
              <div className="flex gap-1 mb-4">
                {[...Array(t.rating)].map((_, i) => (
                  <Star key={i} size={16} className="text-accent" fill="currentColor" />
                ))}
              </div>
              <p className="text-gray-700 italic mb-8 relative z-10">"{t.text}"</p>
              <div className="flex items-center gap-4">
                <img
                  src={t.image}
                  alt={t.name}
                  className="w-12 h-12 rounded-full object-cover border-2 border-accent"
                  referrerPolicy="no-referrer"
                />
                <div>
                  <p className="font-bold text-primary uppercase text-sm tracking-widest">{t.name}</p>
                  <p className="text-xs text-gray-500">Verified Client</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Before/After Teaser */}
        <div className="mt-24 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div className="relative group overflow-hidden rounded-3xl shadow-2xl">
            <div className="flex">
              <div className="w-1/2 relative">
                <img
                  src="https://images.unsplash.com/photo-1599351431247-f13b283253d9?w=400&h=500&fit=crop"
                  alt="Before"
                  className="w-full h-[400px] object-cover grayscale"
                  referrerPolicy="no-referrer"
                />
                <span className="absolute bottom-4 left-4 bg-black/50 text-white text-[10px] font-bold uppercase py-1 px-3 rounded-full backdrop-blur-sm">Before</span>
              </div>
              <div className="w-1/2 relative">
                <img
                  src="https://images.unsplash.com/photo-1621605815841-2879407107cd?w=400&h=500&fit=crop"
                  alt="After"
                  className="w-full h-[400px] object-cover"
                  referrerPolicy="no-referrer"
                />
                <span className="absolute bottom-4 right-4 bg-accent text-primary text-[10px] font-bold uppercase py-1 px-3 rounded-full">After</span>
              </div>
            </div>
            <div className="absolute inset-0 bg-accent/10 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
              <p className="text-white font-black text-2xl uppercase tracking-tighter drop-shadow-lg">The Smart Transformation</p>
            </div>
          </div>
          <div>
            <h3 className="text-3xl font-black uppercase tracking-tighter mb-6">Expertise in <span className="text-accent">African Hair</span></h3>
            <p className="text-gray-600 mb-8 leading-relaxed">
              We specialize in fades, tapers, and styling for black men. Our barbers understand the unique texture and requirements of your hair, ensuring a clean, sharp look every time.
            </p>
            <ul className="space-y-4">
              {['Skin Fades', 'Beard Sculpting', 'Hairline Precision', 'Deep Conditioning'].map((item) => (
                <li key={item} className="flex items-center gap-3 font-bold uppercase text-sm tracking-widest">
                  <div className="w-2 h-2 bg-accent rounded-full" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TrustSection;
