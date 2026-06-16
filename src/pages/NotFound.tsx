import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <div className="max-w-3xl mx-auto px-6 py-32 text-center">
      <h1 className="font-display text-6xl font-bold text-gold mb-4">404</h1>
      <p className="text-xl font-semibold mb-2">Page Not Found</p>
      <p className="text-charcoal/60 dark:text-cream/60 mb-8">
        The page you're looking for doesn't exist or has been moved.
      </p>
      <Link to="/" className="inline-block px-6 py-3 rounded-full bg-gold text-charcoal font-semibold hover:bg-gold-light transition">
        Back to Home
      </Link>
    </div>
  );
}
