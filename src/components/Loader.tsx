import { motion } from 'framer-motion';

export default function Loader() {
  return (
    <div className="flex-1 flex items-center justify-center min-h-[60vh]">
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ repeat: Infinity, duration: 1.5, ease: "linear" }}
        className="w-12 h-12 rounded-full border-4 border-gold/20 border-t-gold"
      />
    </div>
  );
}
