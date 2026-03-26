import { Service, Testimonial, GalleryImage } from './types';

export const BRAND_NAME = "Smart Cuts";
export const PHONE_NUMBER = "+254700712846";
export const WHATSAPP_LINK = `https://wa.me/254700712846`;
export const LOCATION = "Kasarani Sunton, Nairobi, Kenya";
export const OPENING_HOURS = "9:00 AM - 6:00 PM";

export const SERVICES: Service[] = [
  {
    id: 'haircut',
    name: 'Classic Haircut',
    description: 'Precision cut tailored to your head shape and style preference.',
    price: 'KSh 500',
    duration: '30 min',
    icon: 'Scissors'
  },
  {
    id: 'fade',
    name: 'Fade & Styling',
    description: 'Modern skin fade or taper with professional styling finish.',
    price: 'KSh 700',
    duration: '45 min',
    icon: 'Zap'
  },
  {
    id: 'beard',
    name: 'Beard Trim & Shape',
    description: 'Keep your beard sharp with a professional trim and line-up.',
    price: 'KSh 300',
    duration: '20 min',
    icon: 'User'
  },
  {
    id: 'massage',
    name: 'Head Massage',
    description: 'Relaxing scalp massage to relieve stress and improve circulation.',
    price: 'KSh 400',
    duration: '15 min',
    icon: 'Sparkles'
  },
  {
    id: 'kids',
    name: 'Kids Cut',
    description: 'Gentle and stylish cuts for the younger gentlemen.',
    price: 'KSh 400',
    duration: '30 min',
    icon: 'Baby'
  },
  {
    id: 'vip',
    name: 'VIP Grooming Package',
    description: 'Full haircut, beard trim, head massage, and facial scrub.',
    price: 'KSh 1,500',
    duration: '90 min',
    icon: 'Crown'
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: '1',
    name: 'James Mwangi',
    text: 'Best fade I have ever had in Nairobi. The attention to detail is unmatched. Highly recommend Smart Cuts!',
    rating: 5,
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop'
  },
  {
    id: '2',
    name: 'Kevin Otieno',
    text: 'Professional barbers and a very clean environment. I love the booking system, no more waiting in line.',
    rating: 5,
    image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop'
  },
  {
    id: '3',
    name: 'Brian Kamau',
    text: 'Took my son for a haircut and they were so patient with him. He looks sharp! Great service.',
    rating: 5,
    image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop'
  }
];

export const GALLERY_IMAGES: GalleryImage[] = [
  { id: 'g1', url: 'https://images.unsplash.com/photo-1621605815841-2879407107cd?w=600&h=600&fit=crop', alt: 'Sharp skin fade' },
  { id: 'g2', url: 'https://images.unsplash.com/photo-1503951914875-452162b0f3f1?w=600&h=600&fit=crop', alt: 'Beard grooming' },
  { id: 'g3', url: 'https://images.unsplash.com/photo-1599351431247-f13b283253d9?w=600&h=600&fit=crop', alt: 'Modern hair style' },
  { id: 'g4', url: 'https://images.unsplash.com/photo-1585747860715-2ba37e788b70?w=600&h=600&fit=crop', alt: 'Barber at work' },
  { id: 'g5', url: 'https://images.unsplash.com/photo-1593702295094-2825854b0fba?w=600&h=600&fit=crop', alt: 'Classic cut' },
  { id: 'g6', url: 'https://images.unsplash.com/photo-1512690196252-741d2fd35ad0?w=600&h=600&fit=crop', alt: 'Kids haircut' },
];
