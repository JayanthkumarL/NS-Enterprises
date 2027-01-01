import { motion, useReducedMotion } from 'framer-motion'

const EASE = [0.22, 1, 0.36, 1]

export function FadeIn({ children, delay = 0, y = 12, className = '' }) {
  const reduced = useReducedMotion()

  if (reduced) {
    return <div className={className}>{children}</div>
  }

  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.05, margin: '0px 0px -8% 0px' }}
      transition={{ duration: 0.45, delay: delay / 1000, ease: EASE }}
    >
      {children}
    </motion.div>
  )
}
