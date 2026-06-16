export interface BlogPost {
  _id: string;
  title: string;
  slug: string;
  category: string;
  content: string;
  coverImage: string;
  excerpt: string;
  tags: string[];
  comments: any[];
  likes: string[];
  author: string;
  readingTime: string;
  createdAt: string;
}

export const blogs: BlogPost[] = [
  {
    _id: 'b1',
    title: 'The Rise of Japandi: Merging Japanese Minimalism with Scandinavian Functionality',
    slug: 'the-rise-of-japandi',
    category: 'Design Trends',
    content: `<h3>What is Japandi?</h3><p>Japandi is the intersection of Scandinavian minimalism and Japanese wabi-sabi. It focuses on clean lines, bright spaces, and light colors.</p><p>By bringing nature indoors and utilizing sustainable materials, this style has quickly become the defining aesthetic of modern luxury homes.</p>`,
    coverImage: 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1200&q=80',
    excerpt: 'Explore how blending two iconic design philosophies is creating the most sought-after interiors of the decade.',
    tags: ['Japandi', 'Minimalism', 'Trends'],
    comments: [],
    likes: [],
    author: 'Aisha Mehta',
    readingTime: '5 min read',
    createdAt: '2025-10-12T00:00:00Z',
  },
  {
    _id: 'b2',
    title: 'Smart Homes: Seamlessly Integrating Technology into Luxury Design',
    slug: 'smart-homes-technology-luxury-design',
    category: 'Technology',
    content: `<h3>Hidden Tech</h3><p>The true mark of a modern luxury home is how seamlessly technology is integrated without disrupting the aesthetic. Think invisible speakers plastered behind walls, and automated blinds that retract into hidden ceiling pockets.</p>`,
    coverImage: 'https://images.unsplash.com/photo-1558036117-15d82a90b9b1?auto=format&fit=crop&w=1200&q=80',
    excerpt: 'Discover the latest innovations in home automation that don’t compromise on your home’s aesthetic appeal.',
    tags: ['Smart Home', 'Luxury', 'Automation'],
    comments: [],
    likes: [],
    author: 'Karan Singh',
    readingTime: '4 min read',
    createdAt: '2025-09-28T00:00:00Z',
  },
  {
    _id: 'b3',
    title: 'Choosing the Perfect Lighting for Your Modular Kitchen',
    slug: 'perfect-lighting-modular-kitchen',
    category: 'Tips & Guides',
    content: `<h3>Layer Your Lighting</h3><p>A good kitchen requires three types of lighting: ambient, task, and accent. Never rely on a single central ceiling light.</p>`,
    coverImage: 'https://images.unsplash.com/photo-1556909212-d5b604d0c90d?auto=format&fit=crop&w=1200&q=80',
    excerpt: 'A comprehensive guide to ambient, task, and accent lighting for the heart of your home.',
    tags: ['Kitchen', 'Lighting', 'Guide'],
    comments: [],
    likes: [],
    author: 'Neha Patel',
    readingTime: '6 min read',
    createdAt: '2025-08-15T00:00:00Z',
  },
  {
    _id: 'b4',
    title: 'Biophilic Design: Why We Need Nature in Our Living Spaces',
    slug: 'biophilic-design-nature-in-living-spaces',
    category: 'Wellness',
    content: `<h3>Nature Heals</h3><p>Incorporating natural elements like indoor plants, water features, and natural wood grain can significantly reduce stress and increase cognitive function.</p>`,
    coverImage: 'https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=1200&q=80',
    excerpt: 'Learn how incorporating natural elements into your interior architecture can improve mental health and wellbeing.',
    tags: ['Biophilic', 'Nature', 'Wellness'],
    comments: [],
    likes: [],
    author: 'Aisha Mehta',
    readingTime: '7 min read',
    createdAt: '2025-07-22T00:00:00Z',
  },
  {
    _id: 'b5',
    title: 'The Psychology of Color in Office Environments',
    slug: 'psychology-of-color-office',
    category: 'Commercial',
    content: `<h3>Blue for Focus, Yellow for Creativity</h3><p>Color profoundly impacts employee productivity. Find out which hues are best suited for different zones within a corporate office.</p>`,
    coverImage: 'https://images.unsplash.com/photo-1497215848143-2280d922bb7a?auto=format&fit=crop&w=1200&q=80',
    excerpt: 'How strategic color choices in commercial spaces can boost productivity, creativity, and employee satisfaction.',
    tags: ['Office', 'Color Theory', 'Productivity'],
    comments: [],
    likes: [],
    author: 'Rahul Verma',
    readingTime: '5 min read',
    createdAt: '2025-06-10T00:00:00Z',
  },
  {
    _id: 'b6',
    title: 'Maximizing Small Spaces: Studio Apartment Hacks',
    slug: 'maximizing-small-spaces-studio',
    category: 'Tips & Guides',
    content: `<h3>Vertical Storage is Key</h3><p>When floor space is limited, look up. Custom floor-to-ceiling cabinetry draws the eye upward, making the ceiling feel higher while providing massive storage.</p>`,
    coverImage: 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=1200&q=80',
    excerpt: 'Expert techniques to make a 500 sq ft apartment feel spacious, functional, and deeply stylish.',
    tags: ['Small Space', 'Apartment', 'Hacks'],
    comments: [],
    likes: [],
    author: 'Neha Patel',
    readingTime: '4 min read',
    createdAt: '2025-05-05T00:00:00Z',
  },
];
