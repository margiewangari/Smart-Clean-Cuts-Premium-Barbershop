import React from 'react';
import { motion } from 'motion/react';
import { Scissors, Zap, User, Sparkles, Baby, Crown, Clock, Tag } from 'lucide-react';
import { SERVICES } from '../constants';

const iconMap: Record<string, any> = {
  Scissors,
  Zap,
  User,
  Sparkles,
  Baby,
  Crown
};

const Services = () => {
  return (
    <section id="services" className="bg-gray-50 section-padding">
      <div className="max-w-7xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-20">
          <h2 className="text-4xl md:text-5xl font-black tracking-tighter uppercase mb-4">
            Our <span className="text-accent">Premium Services</span>
          </h2>
          <p className="text-gray-600">
            Choose from our range of professional grooming services. Each session is designed to make you look and feel your absolute best.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {SERVICES.map((service, index) => {
            const Icon = iconMap[service.icon] || Scissors;
            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
                className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 hover:shadow-xl transition-all group"
              >
                <div className="bg-primary text-accent w-14 h-14 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <Icon size={28} />
                </div>
                <h3 className="text-xl font-black uppercase tracking-tight mb-3 group-hover:text-accent transition-colors">
                  {service.name}
                </h3>
                <p className="text-gray-500 text-sm mb-6 leading-relaxed">
                  {service.description}
                </p>
                
                <div className="flex items-center justify-between pt-6 border-t border-gray-50">
                  <div className="flex flex-col">
                    <div className="flex items-center gap-1 text-primary font-black text-xl">
                      <Tag size={16} className="text-accent" />
                      {service.price}
                    </div>
                    <div className="flex items-center gap-1 text-gray-400 text-xs font-bold uppercase tracking-widest mt-1">
                      <Clock size={12} />
                      {service.duration}
                    </div>
                  </div>
                  <a
                    href="#booking"
                    className="bg-gray-100 text-primary font-bold py-2 px-4 rounded-xl text-xs uppercase tracking-widest hover:bg-accent hover:text-primary transition-colors"
                  >
                    Book
                  </a>
                </div>
              </motion.div>
            );
          })}
        </div>

        <div className="mt-16 text-center">
          <p className="text-gray-500 font-medium mb-6">Need a custom grooming package?</p>
          <a href="#contact" className="text-accent font-bold uppercase tracking-widest border-b-2 border-accent pb-1 hover:text-primary hover:border-primary transition-all">
            Contact us for group bookings
          </a>
        </div>
      </div>
    </section>
  );
};

export default Services;
