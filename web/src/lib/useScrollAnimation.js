import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'

export default function useScrollAnimation(threshold = 0.15) {
  const [ref, setRef] = useState(null)
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    if (!ref) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
          observer.unobserve(ref)
        }
      },
      { threshold }
    )
    observer.observe(ref)
    return () => observer.disconnect()
  }, [ref, threshold])

  const animationProps = (delay = 0) => ({
    initial: { opacity: 0, y: 40 },
    animate: isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 },
    transition: { duration: 0.6, delay, ease: 'easeOut' },
  })

  return { ref: setRef, isVisible, animationProps }
}