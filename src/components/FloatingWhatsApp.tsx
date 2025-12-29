import { motion } from 'framer-motion';
import { MessageCircle } from 'lucide-react';
import { generalInquiry } from '@/utils/whatsapp';

const FloatingWhatsApp = () => {
  return (
    <motion.button
      onClick={generalInquiry}
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ delay: 1, type: 'spring', stiffness: 200 }}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.95 }}
      className="fixed bottom-6 right-6 z-50 flex items-center gap-2 bg-[#25D366] text-white px-5 py-3 rounded-full shadow-lg hover:shadow-xl transition-shadow animate-pulse-glow"
      style={{ 
        boxShadow: '0 4px 20px rgba(37, 211, 102, 0.4)'
      }}
      aria-label="Order on WhatsApp"
    >
      <MessageCircle className="w-6 h-6" />
      <span className="font-semibold hidden sm:inline">contact now</span>
    </motion.button>
  );
};

export default FloatingWhatsApp;
