import React from 'react';
import { MapPin, Phone, Mail, MessageSquare, Clock } from 'lucide-react';
import { LOCATION, PHONE_NUMBER, WHATSAPP_LINK, OPENING_HOURS, BRAND_NAME } from '../constants';

const LocationContact = () => {
  return (
    <section id="contact" className="bg-white section-padding">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          <div>
            <h2 className="text-4xl md:text-5xl font-black tracking-tighter uppercase mb-8">
              Visit <span className="text-accent">Smart Cuts</span>
            </h2>
            
            <div className="space-y-8">
              <div className="flex items-start gap-6">
                <div className="bg-primary text-accent p-4 rounded-2xl">
                  <MapPin size={28} />
                </div>
                <div>
                  <h4 className="text-lg font-black uppercase tracking-tight mb-2">Our Address</h4>
                  <p className="text-gray-600">{LOCATION}</p>
                  <a
                    href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(LOCATION)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-accent font-bold text-sm uppercase tracking-widest mt-2 inline-block hover:underline"
                  >
                    Get Directions
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-6">
                <div className="bg-primary text-accent p-4 rounded-2xl">
                  <Phone size={28} />
                </div>
                <div>
                  <h4 className="text-lg font-black uppercase tracking-tight mb-2">Call Us</h4>
                  <p className="text-gray-600">{PHONE_NUMBER}</p>
                  <p className="text-gray-400 text-sm">Available during opening hours</p>
                </div>
              </div>

              <div className="flex items-start gap-6">
                <div className="bg-primary text-accent p-4 rounded-2xl">
                  <Clock size={28} />
                </div>
                <div>
                  <h4 className="text-lg font-black uppercase tracking-tight mb-2">Working Hours</h4>
                  <p className="text-gray-600">{OPENING_HOURS}</p>
                  <p className="text-gray-400 text-sm">Monday - Sunday</p>
                </div>
              </div>
            </div>

            <div className="mt-12 flex flex-wrap gap-4">
              <a
                href={`tel:${PHONE_NUMBER}`}
                className="btn-primary flex items-center gap-2"
              >
                <Phone size={20} />
                Call Now
              </a>
              <a
                href={WHATSAPP_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-[#25D366] text-white font-bold py-3 px-8 rounded-md flex items-center gap-2 hover:scale-105 transition-transform"
              >
                <MessageSquare size={20} />
                WhatsApp
              </a>
            </div>
          </div>

          <div className="h-[500px] rounded-3xl overflow-hidden shadow-2xl border-8 border-gray-50 relative">
            {/* Placeholder for Google Maps Embed */}
            <iframe
              title="Smart Cuts Location"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3988.918949576135!2d36.9015!3d-1.2185!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x182f1665a5694787%3A0x641e016107947a58!2sKasarani%2C%20Nairobi!5e0!3m2!1sen!2ske!4v1711450000000!5m2!1sen!2ske"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
            <div className="absolute top-4 left-4 bg-primary text-white py-2 px-4 rounded-full text-[10px] font-bold uppercase tracking-widest shadow-lg">
              Smart Cuts • Kasarani Sunton
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default LocationContact;
