'use client'

import { motion } from 'framer-motion'
import { useCursor } from '@/app/context/CursorContext'
import { useEffect, useState } from 'react'

export function CustomCursor() {
  const { x, y, isHovering } = useCursor()
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    setIsVisible(true)
  }, [])

  if (!isVisible) return null

  return (
    <>
      <motion.div
        className="fixed w-6 h-6 pointer-events-none z-50"
        animate={{ x: x - 12, y: y - 12 }}
        transition={{ duration: 0, type: 'spring', stiffness: 500, damping: 28 }}
      >
        <div className="w-6 h-6 rounded-full border-2 border-accent opacity-50" />
      </motion.div>

      <motion.div
        className="fixed w-3 h-3 pointer-events-none z-50 bg-accent rounded-full"
        animate={{ x: x - 6, y: y - 6 }}
        transition={{ duration: 0.1 }}
      />
    </>
  )
}
