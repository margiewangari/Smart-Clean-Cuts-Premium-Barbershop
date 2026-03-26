import React from 'react';
import { motion } from 'motion/react';
import { CheckCircle2, Award, ShieldCheck, Zap } from 'lucide-react';
import { BRAND_NAME } from '../constants';

const About = () => {
  const features = [
    { icon: Award, title: 'Skilled Barbers', desc: 'Masters of the craft with years of experience.' },
    { icon: ShieldCheck, title: 'Hygiene First', desc: 'Strict sanitation and clean tools for every client.' },
    { icon: Zap, title: 'Fast Service', desc: 'Efficient grooming without compromising quality.' },
    { icon: CheckCircle2, title: 'Modern Styles', desc: 'Always up-to-date with the latest trends.' },
  ];

  return (
    <section id="about" className="bg-white section-padding">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="relative">
            <div className="grid grid-cols-2 gap-4">
              <motion.img
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                src="https://images.unsplash.com/photo-1585747860715-2ba37e788b70?w=500&h=600&fit=crop"
                alt="Barber Shop"
                className="rounded-3xl shadow-lg mt-8"
                referrerPolicy="no-referrer"
              />
              <motion.img
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                src="https://images.unsplash.com/photo-1621605815841-2879407107cd?w=500&h=600&fit=crop"
                alt="Haircut Detail"
                className="rounded-3xl shadow-lg"
                referrerPolicy="no-referrer"
              />
            </div>
            {/* Experience Badge */}
            <div className="absolute -bottom-6 -right-6 bg-accent text-primary p-8 rounded-3xl shadow-2xl text-center">
              <p className="text-5xl font-black leading-none">10+</p>
              <p className="text-xs font-bold uppercase tracking-widest mt-2">Years of<br />Experience</p>
            </div>
          </div>

          <div>
            <h2 className="text-4xl md:text-5xl font-black tracking-tighter uppercase mb-6">
              The <span className="text-accent">Smart Cuts</span> Story
            </h2>
            <p className="text-gray-600 text-lg mb-8 leading-relaxed">
              Founded in the heart of Kasarani, {BRAND_NAME} was built on a simple philosophy: every man deserves to look his best without the hassle. We've combined traditional barbering techniques with modern style and technology to create a grooming destination that respects your time and your style.
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {features.map((f, i) => (
                <div key={i} className="flex gap-4">
                  <div className="bg-gray-100 p-3 rounded-2xl h-fit">
                    <f.icon className="text-accent" size={24} />
                  </div>
                  <div>
                    <h4 className="font-black uppercase text-sm tracking-tight mb-1">{f.title}</h4>
                    <p className="text-xs text-gray-500">{f.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-12 flex items-center gap-6">
              <div className="flex -space-x-4">
                {[1, 2, 3].map((i) => (
                  <img
                    key={i}
                    src={`https://i.pravatar.cc/100?img=${i + 10}`}
                    alt="Barber"
                    className="w-12 h-12 rounded-full border-4 border-white object-cover"
                  />
                ))}
              </div>
              <p className="text-sm font-bold uppercase tracking-widest text-primary/60">
                Meet our team of <span className="text-primary">Master Barbers</span>
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
