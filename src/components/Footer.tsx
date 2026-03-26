import React from 'react';
import { Scissors, Instagram, Facebook, Twitter, Phone, Mail, MapPin } from 'lucide-react';
import { BRAND_NAME, PHONE_NUMBER, LOCATION, OPENING_HOURS } from '../constants';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-primary text-white pt-20 pb-10 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div className="space-y-6">
            <a href="#" className="flex items-center gap-2">
              <Scissors className="text-accent w-8 h-8" />
              <span className="text-2xl font-black tracking-tighter uppercase">
                {BRAND_NAME.split(' ')[0]}<span className="text-accent">{BRAND_NAME.split(' ')[1]}</span>
              </span>
            </a>
            <p className="text-white/50 text-sm leading-relaxed">
              Premium grooming experience tailored for the modern man. Sharp cuts, smart style, and professional service in the heart of Kasarani.
            </p>
            <div className="flex gap-4">
              <a href="#" className="bg-white/5 p-3 rounded-xl hover:bg-accent hover:text-primary transition-all">
                <Instagram size={20} />
              </a>
              <a href="#" className="bg-white/5 p-3 rounded-xl hover:bg-accent hover:text-primary transition-all">
                <Facebook size={20} />
              </a>
              <a href="#" className="bg-white/5 p-3 rounded-xl hover:bg-accent hover:text-primary transition-all">
                <Twitter size={20} />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-lg font-black uppercase tracking-tight mb-6">Quick Links</h4>
            <ul className="space-y-4 text-sm font-bold uppercase tracking-widest text-white/50">
              <li><a href="#" className="hover:text-accent transition-colors">Home</a></li>
              <li><a href="#services" className="hover:text-accent transition-colors">Services</a></li>
              <li><a href="#about" className="hover:text-accent transition-colors">About Us</a></li>
              <li><a href="#gallery" className="hover:text-accent transition-colors">Gallery</a></li>
              <li><a href="#booking" className="hover:text-accent transition-colors">Book Now</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-black uppercase tracking-tight mb-6">Contact Info</h4>
            <ul className="space-y-4 text-sm text-white/50">
              <li className="flex items-start gap-3">
                <MapPin size={18} className="text-accent shrink-0" />
                <span>{LOCATION}</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={18} className="text-accent shrink-0" />
                <span>{PHONE_NUMBER}</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={18} className="text-accent shrink-0" />
                <span>hello@smartcuts.co.ke</span>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-black uppercase tracking-tight mb-6">Newsletter</h4>
            <p className="text-white/50 text-sm mb-6">Subscribe for grooming tips and special offers.</p>
            <form className="flex gap-2">
              <input
                type="email"
                placeholder="Email Address"
                className="bg-white/5 border border-white/10 rounded-xl py-3 px-4 text-sm focus:outline-none focus:border-accent w-full"
              />
              <button className="bg-accent text-primary p-3 rounded-xl hover:bg-accent-hover transition-colors">
                <Scissors size={20} />
              </button>
            </form>
          </div>
        </div>

        <div className="pt-10 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6 text-[10px] font-bold uppercase tracking-[0.2em] text-white/30">
          <p>© {currentYear} {BRAND_NAME}. All Rights Reserved.</p>
          <div className="flex gap-8">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
