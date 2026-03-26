import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Calendar, User, Phone, Scissors, CheckCircle, MessageSquare } from 'lucide-react';
import { SERVICES, WHATSAPP_LINK } from '../constants';

const BookingForm = () => {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    service: '',
    date: '',
    time: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate API call
    setTimeout(() => {
      setIsSubmitted(true);
    }, 1000);
  };

  if (isSubmitted) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="bg-white p-12 rounded-3xl shadow-2xl text-center max-w-lg mx-auto"
      >
        <div className="bg-green-100 text-green-600 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6">
          <CheckCircle size={40} />
        </div>
        <h3 className="text-3xl font-black uppercase tracking-tighter mb-4">Booking Confirmed!</h3>
        <p className="text-gray-600 mb-8">
          Thank you, <span className="font-bold text-primary">{formData.name}</span>. We've received your request for a <span className="font-bold text-primary">{formData.service}</span> on <span className="font-bold text-primary">{formData.date}</span> at <span className="font-bold text-primary">{formData.time}</span>.
        </p>
        <button
          onClick={() => setIsSubmitted(false)}
          className="btn-primary w-full"
        >
          Book Another Session
        </button>
      </motion.div>
    );
  }

  return (
    <section id="booking" className="section-padding bg-gray-50">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-4xl md:text-5xl font-black tracking-tighter uppercase mb-6">
              Book Your <span className="text-accent">Fresh Look</span>
            </h2>
            <p className="text-gray-600 text-lg mb-10 leading-relaxed">
              Skip the queue and secure your spot. Choose your service, pick a time that works for you, and get an instant confirmation.
            </p>
            
            <div className="space-y-6">
              <div className="flex items-center gap-4">
                <div className="bg-accent/10 p-3 rounded-2xl">
                  <CheckCircle size={24} className="text-accent" />
                </div>
                <p className="font-bold uppercase text-sm tracking-widest">Instant Confirmation</p>
              </div>
              <div className="flex items-center gap-4">
                <div className="bg-accent/10 p-3 rounded-2xl">
                  <CheckCircle size={24} className="text-accent" />
                </div>
                <p className="font-bold uppercase text-sm tracking-widest">No Pre-payment Required</p>
              </div>
              <div className="flex items-center gap-4">
                <div className="bg-accent/10 p-3 rounded-2xl">
                  <CheckCircle size={24} className="text-accent" />
                </div>
                <p className="font-bold uppercase text-sm tracking-widest">Professional Consultation</p>
              </div>
            </div>

            <div className="mt-12 p-8 bg-primary rounded-3xl text-white">
              <p className="text-accent font-bold uppercase tracking-widest text-xs mb-2">Prefer WhatsApp?</p>
              <h4 className="text-xl font-black uppercase mb-4">Book via Chat</h4>
              <a
                href={WHATSAPP_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 bg-[#25D366] text-white font-bold py-3 px-6 rounded-xl hover:scale-105 transition-transform"
              >
                <MessageSquare size={20} />
                WhatsApp Booking
              </a>
            </div>
          </div>

          <div className="bg-white p-8 md:p-12 rounded-3xl shadow-2xl border border-gray-100">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-widest text-gray-400 flex items-center gap-2">
                    <User size={14} /> Full Name
                  </label>
                  <input
                    required
                    type="text"
                    placeholder="John Doe"
                    className="w-full bg-gray-50 border border-gray-200 rounded-xl py-3 px-4 focus:outline-none focus:border-accent transition-colors"
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-widest text-gray-400 flex items-center gap-2">
                    <Phone size={14} /> Phone Number
                  </label>
                  <input
                    required
                    type="tel"
                    placeholder="+254 7..."
                    className="w-full bg-gray-50 border border-gray-200 rounded-xl py-3 px-4 focus:outline-none focus:border-accent transition-colors"
                    value={formData.phone}
                    onChange={(e) => setFormData({...formData, phone: e.target.value})}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-widest text-gray-400 flex items-center gap-2">
                  <Scissors size={14} /> Select Service
                </label>
                <select
                  required
                  className="w-full bg-gray-50 border border-gray-200 rounded-xl py-3 px-4 focus:outline-none focus:border-accent transition-colors appearance-none"
                  value={formData.service}
                  onChange={(e) => setFormData({...formData, service: e.target.value})}
                >
                  <option value="">Choose a service...</option>
                  {SERVICES.map(s => (
                    <option key={s.id} value={s.name}>{s.name} - {s.price}</option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-widest text-gray-400 flex items-center gap-2">
                    <Calendar size={14} /> Date
                  </label>
                  <input
                    required
                    type="date"
                    className="w-full bg-gray-50 border border-gray-200 rounded-xl py-3 px-4 focus:outline-none focus:border-accent transition-colors"
                    value={formData.date}
                    onChange={(e) => setFormData({...formData, date: e.target.value})}
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-widest text-gray-400 flex items-center gap-2">
                    <Calendar size={14} /> Time
                  </label>
                  <input
                    required
                    type="time"
                    className="w-full bg-gray-50 border border-gray-200 rounded-xl py-3 px-4 focus:outline-none focus:border-accent transition-colors"
                    value={formData.time}
                    onChange={(e) => setFormData({...formData, time: e.target.value})}
                  />
                </div>
              </div>

              <button type="submit" className="btn-primary w-full py-4 text-lg mt-4">
                Confirm Booking
              </button>
              <p className="text-center text-[10px] text-gray-400 uppercase tracking-widest font-bold">
                Instant Confirmation • Limited Slots Available Today
              </p>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BookingForm;
