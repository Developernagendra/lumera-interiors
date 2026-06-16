export interface TeamMember {
  name: string;
  role: string;
  image: string;
  bio: string;
}

export const team: TeamMember[] = [
  {
    name: 'Aisha Mehta',
    role: 'Principal Architect',
    image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=800&q=80',
    bio: 'With over 15 years in luxury design, Aisha brings a visionary approach to space and light.',
  },
  {
    name: 'Karan Singh',
    role: 'Lead Interior Designer',
    image: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=800&q=80',
    bio: 'Karan specializes in blending modern minimalism with warm, traditional textures.',
  },
  {
    name: 'Neha Patel',
    role: 'Space Planning Expert',
    image: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=800&q=80',
    bio: 'Neha ensures that every inch of your space is utilized effectively without compromising aesthetics.',
  },
  {
    name: 'Rahul Verma',
    role: 'Project Manager',
    image: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=800&q=80',
    bio: 'Rahul orchestrates the execution on-site, ensuring timelines and quality standards are strictly met.',
  },
];
