export interface Testimonial {
  _id: string;
  name: string;
  role: string;
  message: string;
  rating: number;
  image?: string;
}

export const testimonials: Testimonial[] = [
  {
    _id: 't1',
    name: 'Anita Sharma',
    role: 'Homeowner, Darbhanga, Bihar',
    message: 'Lumera Interiors transformed our apartment beyond imagination. Professional, punctual, and highly creative! Their attention to detail is unmatched.',
    rating: 5,
    image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&q=80',
  },
  {
    _id: 't2',
    name: 'Rohan Iyer',
    role: 'Villa Owner, Bengaluru',
    message: 'From design to execution, everything was seamless. I highly recommend their turnkey service for a stress-free experience. The luxury finish is incredible.',
    rating: 5,
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80',
  },
  {
    _id: 't3',
    name: 'Vikram Singh',
    role: 'CEO, TechCorp Pvt Ltd',
    message: 'Our new office reflects our brand perfectly. Great communication throughout the project and they delivered exactly on schedule.',
    rating: 4,
    image: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=150&q=80',
  },
  {
    _id: 't4',
    name: 'Meera Desai',
    role: 'Cafe Owner, Delhi',
    message: 'They understood our industrial-chic vision perfectly. Footfall has actually increased simply because people love the ambiance they created.',
    rating: 5,
    image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=150&q=80',
  },
  {
    _id: 't5',
    name: 'Priya & Rahul Verma',
    role: 'Homeowners, Pune',
    message: 'The modular kitchen they designed for us is not just beautiful but incredibly functional. It has made cooking an absolute joy for our family.',
    rating: 5,
    image: 'https://images.unsplash.com/photo-1607990281513-2c110a25bd8c?auto=format&fit=crop&w=150&q=80',
  },
];
