"use client";

import React from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { MOTION } from './constants'

type Props = {
  children: React.ReactNode
  /** Index in a list, for a 40ms stagger (capped). */
  index?: number
  className?: string
}

/** Fades and lifts content in once as it scrolls into view. Static under reduced motion. */
export function Reveal({ children, index = 0, className }: Props) {
  const reduce = useReducedMotion()
  if (reduce) return <div className={className}>{children}</div>
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -10% 0px' }}
      transition={{ duration: MOTION.duration, ease: MOTION.ease, delay: Math.min(index, 5) * 0.04 }}
    >
      {children}
    </motion.div>
  )
}
