'use client'

import { motion, AnimatePresence } from 'framer-motion'
import { CalendarCheck } from 'lucide-react'
import { useScrollY } from '@/hooks/useScrollY'

export default function StickyBookButton() {
  const visible = useScrollY(600)

  return (
    <AnimatePresence>
      {visible && (
        <motion.a
          href="#book"
          initial={{ opacity: 0, y: 20, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 20, scale: 0.9 }}
          transition={{ type: 'spring', stiffness: 200, damping: 20 }}
          className="fixed bottom-6 right-6 z-50 flex items-center gap-2.5 px-5 py-3.5 rounded-pill bg-blush-gradient text-white font-body font-semibold text-sm shadow-gold-glow tracking-wide uppercase hover:scale-105 transition-transform duration-200 cursor-pointer"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.97 }}
        >
          <CalendarCheck size={17} />
          <span className="hidden sm:block">Book Now</span>
        </motion.a>
      )}
    </AnimatePresence>
  )
}
