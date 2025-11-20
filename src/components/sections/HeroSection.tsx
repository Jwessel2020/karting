import { Button } from '@/components/common/Button'
import { focusAreas, mission } from '@/content/strategy'

const heroImages = [
  { src: '/media/asd4.jpg', caption: 'IE 390cc Race Series · Kartpetania' },
  { src: '/media/stu_9039.jpeg', caption: 'Tillotson T4 testing with MJ Racing' },
  { src: '/media/asd2.jpg', caption: 'Rotax Max coaching at Ángel Burgueño' },
  { src: '/media/asd3.jpg', caption: 'Endurance prep & pit simulations' },
]

export function HeroSection() {
  return (
    <section className="hero" id="mission">
      <div className="page-width hero-layout">
        <div className="hero-copy">
          <p className="section-eyebrow">Strategy & Objectives</p>
          <h1>{mission.title}</h1>
          <p>{mission.description}</p>
          <div className="hero-cta">
            <Button href="#pathway">Explore the Pathway</Button>
            <Button
              href="mailto:iekarting@ie.edu?subject=Join%20IE%20Karting%20Driver%20Development"
              variant="secondary"
            >
              Book a Test Day
            </Button>
          </div>
          <div className="hero-highlights">
            {focusAreas.map((area) => (
              <div className="hero-highlight" key={area.title}>
                <strong>{area.title}</strong>
                <span>{area.detail}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="hero-gallery" aria-label="Karting photo highlights">
          {heroImages.map((image) => (
            <figure key={image.src} className="hero-gallery-card">
              <img src={image.src} alt={image.caption} loading="lazy" />
              <figcaption>{image.caption}</figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}

