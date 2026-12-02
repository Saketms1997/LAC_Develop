// WhatsApp business number (country code + 10 digits). Can be overridden per
// deployment with VITE_WHATSAPP_NUMBER in a .env file; anything that is not a
// valid number is ignored and the default is used.
const DEFAULT_WHATSAPP = '919782195383';
const envNumber = String(import.meta.env?.VITE_WHATSAPP_NUMBER || '').replace(/\D/g, '');
export const WHATSAPP_NUMBER = /^\d{11,13}$/.test(envNumber) ? envNumber : DEFAULT_WHATSAPP;

export const COMPANY_INFO = {
  name: 'LAC Stones Pvt. Ltd.',
  shortName: 'LAC STONES',
  tagline: 'Nature, Crafted for Timeless Spaces.',
  description: 'Your trusted partner for premium marble, granite, natural stones, and tiles',
  email: 'info@lacstones.com',
  phone: '+91-9782195383',
  address: 'Stone Plaza, Industrial Area, Jaipur, Rajasthan 302001, India',
  established: 2010,
  experience: 'Over 15 years of excellence in natural stone supply and services',
};

export const NAV_LINKS = [
  { label: 'Home', path: '/' },
  { label: 'Products', path: '/products' },
  { label: 'Projects', path: '/projects' },
  { label: 'Trade & Export', path: '/trade' },
  { label: 'About', path: '/about' },
  { label: 'Contact', path: '/contact' },
];

export const FOOTER_LINKS = {
  products: [
    { label: 'CNC Stone Products', path: '/products?category=cnc' },
    { label: 'Marble', path: '/products?category=marble' },
    { label: 'Granite', path: '/products?category=granite' },
    { label: 'Natural Stones', path: '/products?category=natural-stones' },
    { label: 'Tiles', path: '/products?category=tiles' },
  ],
  company: [
    { label: 'About Us', path: '/about' },
    { label: 'Our Projects', path: '/projects' },
    { label: 'Quality Assurance', path: '/about#quality' },
    { label: 'Blog', path: '#' },
  ],
  support: [
    { label: 'Contact Us', path: '/contact' },
    { label: 'FAQ', path: '#' },
    { label: 'Privacy Policy', path: '#' },
    { label: 'Terms & Conditions', path: '#' },
  ],
};

export const WHY_CHOOSE_US = [
  {
    id: 1,
    icon: 'Award',
    title: 'Premium Quality',
    description: 'Handpicked stones from the finest quarries across India and international sources.',
  },
  {
    id: 2,
    icon: 'TrendingUp',
    title: 'Expert Craftsmanship',
    description: 'Precision cutting, polishing, and finishing by experienced artisans.',
  },
  {
    id: 3,
    icon: 'Zap',
    title: 'Fast Delivery',
    description: 'Quick turnaround time with reliable logistics and on-time delivery.',
  },
  {
    id: 4,
    icon: 'DollarSign',
    title: 'Competitive Pricing',
    description: 'Best value for money without compromising on quality.',
  },
  {
    id: 5,
    icon: 'Users',
    title: 'Expert Consultation',
    description: 'Professional guidance for your project requirements and design preferences.',
  },
  {
    id: 6,
    icon: 'Shield',
    title: 'Quality Guaranteed',
    description: 'Every product undergoes rigorous quality checks and inspection.',
  },
];

export const TESTIMONIALS = [
  {
    id: 1,
    name: 'Rajesh Kumar',
    role: 'Architect',
    image: 'https://i.pravatar.cc/150?img=1',
    text: 'LAC Stones provided exceptional marble for our luxury villa project. Their quality and craftsmanship exceeded our expectations.',
    rating: 5,
  },
  {
    id: 2,
    name: 'Priya Sharma',
    role: 'Interior Designer',
    image: 'https://i.pravatar.cc/150?img=2',
    text: 'Working with this team is a pleasure. They deliver on time, maintain quality standards, and provide excellent customer support.',
    rating: 5,
  },
  {
    id: 3,
    name: 'Amit Patel',
    role: 'Business Owner',
    image: 'https://i.pravatar.cc/150?img=3',
    text: 'For our commercial project, we needed reliable stone suppliers. LAC Stones proved to be the perfect partner with competitive prices and reliability.',
    rating: 5,
  },
  {
    id: 4,
    name: 'Neha Verma',
    role: 'Homeowner',
    image: 'https://i.pravatar.cc/150?img=4',
    text: 'Beautiful marble slabs for our home renovation. The variety, quality, and professionalism were outstanding. Highly recommended!',
    rating: 5,
  },
];
