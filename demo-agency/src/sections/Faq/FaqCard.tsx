import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';
import { useAppContext } from '../../contexts/AppContext';
import { getLocalizedText } from '../../lib/locale';
import type { FaqCardItem as FaqCardType } from '../../types/documents/faqSection';
import { PortableText } from '@portabletext/react';

interface FaqCardProps {
  card: FaqCardType;
  index: number;
  variant: 'homepage' | 'subpage';
}

export function FaqCard({ card, index, variant }: FaqCardProps) {

  console.log('faq', card);
  const { language } = useAppContext();
  const [isOpen, setIsOpen] = useState(false);
  const isHomepage = variant === 'homepage';

  const question = getLocalizedText(card.question, language);
  const answerBlocks = language === 'am' && card.answer.am ? card.answer.am : card.answer.en;
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05, duration: 0.3 }}
      className="border rounded-xl overflow-hidden"
    >
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full px-4 py-3 md:px-6 cursor-pointer  md:py-4 flex items-center justify-between text-left hover:bg-muted/50 transition"
      >
        <span className={`font-medium ${isHomepage ? 'text-sm md:text-base' : 'text-base md:text-lg'}`}>
          {question}
        </span>
        <span className="text-primary text-xl flex-shrink-0 ml-4">
          {isOpen ? '−' : '+'}
        </span>
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden"
          >
            <div className={`px-4 pb-4 md:px-6 md:pb-6 text-muted-foreground ${isHomepage ? 'text-sm' : 'text-base'}`}>
              {Array.isArray(answerBlocks)? <PortableText value={answerBlocks} />: answerBlocks}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}