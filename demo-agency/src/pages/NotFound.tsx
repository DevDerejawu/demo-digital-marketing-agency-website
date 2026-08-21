import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useAppContext } from '../contexts/AppContext';

export function NotFoundPage() {
  const { language } = useAppContext();

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="min-h-[70vh] flex items-center justify-center px-4"
    >
      <div className="text-center max-w-2xl">
        {/* 404 Number */}
        <h1 className="text-8xl md:text-9xl font-bold text-primary/20 select-none">404</h1>

        {/* Title */}
        <h2 className="text-3xl md:text-4xl font-bold mt-4">
          {language === 'am' ? 'ገጽ አልተገኘም' : 'Page Not Found'}
        </h2>

        {/* Description */}
        <p className="text-muted-foreground mt-4 text-base md:text-lg">
          {language === 'am'
            ? 'የሚፈልጉት ገጽ ተንቀሳቅሷል፣ ተሰርዟል ወይም በጭራሽ አልነበረም።'
            : 'The page you are looking for has been moved, deleted, or never existed.'}
        </p>

        {/* Back to Home Button */}
        <Link
          to="/"
          className="inline-block mt-8 px-6 py-3 bg-primary text-primary-foreground rounded-lg font-medium hover:opacity-90 transition"
        >
          {language === 'am' ? 'ወደ መነሻ ተመለስ' : 'Back to Home'}
        </Link>
      </div>
    </motion.div>
  );
}