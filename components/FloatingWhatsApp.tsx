import React from 'react';
import { motion } from 'framer-motion';
import { MessageCircle } from 'lucide-react';

export const FloatingWhatsApp: React.FC = () => {
  return (
    <motion.a
      href="https://wa.me/593996397537"
      target="_blank"
      rel="noreferrer"
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ delay: 2, type: "spring" }}
      whileHover={{ scale: 1.1 }}
      className="fixed bottom-6 right-6 z-40 bg-green-600 text-white p-4 rounded-full shadow-[0_0_20px_rgba(22,163,74,0.5)] flex items-center justify-center cursor-pointer group"
      aria-label="Chat en WhatsApp"
    >
      <div className="absolute inset-0 rounded-full border-2 border-green-400 opacity-0 group-hover:animate-ping"></div>
      <MessageCircle size={28} fill="currentColor" className="relative z-10" />
      
      {/* Tooltip */}
      <span className="absolute right-full mr-4 bg-white text-midnight-900 px-3 py-1 rounded-lg text-xs font-bold whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity shadow-lg">
        ¡Hablemos!
      </span>
    </motion.a>
  );
};