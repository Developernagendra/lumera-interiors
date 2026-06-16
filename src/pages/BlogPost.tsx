import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, Clock } from 'lucide-react';
import { blogs } from '../data/blogs';
import SEO from '../components/SEO';
import NotFound from './NotFound';

export default function BlogPostPage() {
  const { slug } = useParams();
  const blog = blogs.find((b) => b.slug === slug);

  if (!blog) {
    return <NotFound />;
  }

  return (
    <div className="pt-24 pb-16 min-h-screen bg-cream/30 dark:bg-charcoal">
      <SEO title={`${blog.title} | Lumera Journal`} description={blog.excerpt} />

      <article className="max-w-4xl mx-auto px-6 lg:px-12">
        <Link to="/blog" className="inline-flex items-center gap-2 text-sm font-bold text-charcoal/60 dark:text-cream/60 hover:text-gold transition-colors mb-8">
          <ArrowLeft size={16} /> Back to Journal
        </Link>
        
        <header className="mb-12">
          <div className="flex flex-wrap items-center gap-4 text-sm font-bold tracking-wider uppercase mb-6">
            <span className="text-gold">{blog.category}</span>
            <span className="w-1.5 h-1.5 rounded-full bg-charcoal/20 dark:bg-cream/20" />
            <span className="text-charcoal/50 dark:text-cream/50 flex items-center gap-2">
              <Clock size={16} /> {blog.readingTime}
            </span>
          </div>
          
          <motion.h1 
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
            className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight mb-8"
          >
            {blog.title}
          </motion.h1>
          
          <div className="flex items-center gap-4 border-t border-gold/10 pt-6">
            <div className="w-12 h-12 rounded-full bg-gold text-white flex items-center justify-center font-bold text-xl">
              {blog.author[0]}
            </div>
            <div>
              <div className="font-bold text-lg">{blog.author}</div>
              <div className="text-sm text-charcoal/50 dark:text-cream/50">
                {new Date(blog.createdAt).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
              </div>
            </div>
          </div>
        </header>

        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.1 }}
          className="aspect-video rounded-3xl overflow-hidden mb-12 shadow-2xl"
        >
          <img src={blog.coverImage} alt={blog.title} className="w-full h-full object-cover" />
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
          className="prose prose-lg dark:prose-invert prose-headings:font-display prose-headings:font-bold prose-a:text-gold hover:prose-a:text-gold-light max-w-none"
          dangerouslySetInnerHTML={{ __html: blog.content }}
        />
        
        <div className="mt-16 pt-8 border-t border-gold/10 flex flex-wrap gap-2">
          {blog.tags.map(tag => (
            <span key={tag} className="px-4 py-2 bg-white dark:bg-charcoal/50 border border-gold/10 rounded-full text-sm font-semibold text-charcoal/70 dark:text-cream/70">
              #{tag}
            </span>
          ))}
        </div>
      </article>
    </div>
  );
}
