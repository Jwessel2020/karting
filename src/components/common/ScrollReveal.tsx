import { useRef, useEffect } from 'react'
import { motion, useInView, useAnimation } from 'framer-motion'

type ScrollRevealProps = {
  children: React.ReactNode
  width?: 'fit-content' | '100%'
  delay?: number
}

export const ScrollReveal = ({ children, width = '100%', delay = 0.2 }: ScrollRevealProps) => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-50px' })
  const mainControls = useAnimation()

  useEffect(() => {
    if (isInView) {
      mainControls.start('visible')
    }
  }, [isInView, mainControls])

  return (
    <div ref={ref} style={{ width, overflow: 'hidden' }}>
      <motion.div
        variants={{
          hidden: { opacity: 0, y: 20 },
          visible: { opacity: 1, y: 0 },
        }}
        initial="hidden"
        animate={mainControls}
        transition={{ duration: 0.6, delay, ease: 'easeOut' }}
      >
        {children}
      </motion.div>
    </div>
  )
}

