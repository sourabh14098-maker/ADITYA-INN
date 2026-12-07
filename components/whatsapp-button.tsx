'use client'

import { motion } from 'framer-motion'
import { MessageCircle } from 'lucide-react'
import { whatsappLink } from '@/lib/hotel-config'

export function WhatsAppButton() {
  const url = whatsappLink('Hello THE GRAND AURELIA! I would like to inquire about room availability.')

  return (
    <motion.a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with THE GRAND AURELIA on WhatsApp"
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ delay: 1, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ scale: 1.08 }}
      whileTap={{ scale: 0.95 }}
      className="fixed bottom-6 right-6 z-40 flex h-13 w-13 items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_8px_25px_-5px_rgba(37,211,102,0.5)] transition-shadow duration-300 hover:shadow-[0_12px_30px_-5px_rgba(37,211,102,0.7)]"
    >
      <MessageCircle className="h-6 w-6 fill-current stroke-none" />
      <span className="sr-only">Chat on WhatsApp</span>
    </motion.a>
  )
}
