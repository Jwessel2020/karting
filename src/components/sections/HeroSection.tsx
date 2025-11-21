import { motion } from 'framer-motion'
import { Button } from '@/components/common/Button'
import { focusAreas, mission } from '@/content/strategy'

const heroImages = [
  { src: '/media/asd4.jpg', caption: 'IE 390cc Race Series · Kartpetania' },
  { src: '/media/stu_9039.jpeg', caption: 'Tillotson T4 testing with MJ Racing' },
  { src: '/media/mery.jpg', caption: 'Rotax Max coaching at Ángel Burgueño' },
  { src: '/media/asd3.jpg', caption: 'Endurance prep & pit simulations' },
]

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
    },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
}

export function HeroSection() {
  return (
    <section className="hero" id="mission">
      <div className="page-width hero-layout">
        <motion.div
          className="hero-copy"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <motion.p className="section-eyebrow" variants={itemVariants}>
            Strategy & Objectives
          </motion.p>
          <motion.h1 variants={itemVariants}>{mission.title}</motion.h1>
          <motion.p variants={itemVariants}>{mission.description}</motion.p>
          <motion.div className="hero-cta" variants={itemVariants}>
            <Button href="#pathway">Explore the Pathway</Button>
            <Button
              href="mailto:iekarting@ie.edu?subject=Join%20IE%20Karting%20Driver%20Development"
              variant="secondary"
            >
              Book a Test Day
            </Button>
          </motion.div>
          <motion.div className="hero-highlights" variants={itemVariants}>
            {focusAreas.map((area) => (
              <div className="hero-highlight" key={area.title}>
                <strong>{area.title}</strong>
                <span>{area.detail}</span>
              </div>
            ))}
          </motion.div>
        </motion.div>
        <motion.div
          className="hero-gallery"
          aria-label="Karting photo highlights"
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.4, ease: 'easeOut' }}
        >
          {heroImages.map((image) => (
            <figure key={image.src} className="hero-gallery-card">
              <img src={image.src} alt={image.caption} loading="lazy" />
              <figcaption>{image.caption}</figcaption>
            </figure>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
