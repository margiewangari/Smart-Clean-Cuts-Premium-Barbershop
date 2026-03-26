import React from 'react';
import { motion } from 'motion/react';
import { GALLERY_IMAGES } from '../constants';

const Gallery = () => {
  return (
    <section id="gallery" className="bg-primary section-padding">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
          <div className="max-w-xl">
            <h2 className="text-4xl md:text-5xl font-black tracking-tighter uppercase text-white mb-4">
              Our <span className="text-accent">Masterpieces</span>
            </h2>
            <p className="text-white/60 text-lg">
              A glimpse into the sharp styles and precision cuts we deliver daily.
            </p>
          </div>
          <a href="#booking" className="btn-primary">
            Get This Look
          </a>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-8">
          {GALLERY_IMAGES.map((img, index) => (
            <motion.div
              key={img.id}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="relative group aspect-square overflow-hidden rounded-3xl cursor-pointer"
            >
              <img
                src={img.url}
                alt={img.alt}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-6">
                <p className="text-white font-bold uppercase text-xs tracking-widest">{img.alt}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Gallery;
