import { Card } from '@/components/common/Card'
import { ScrollReveal } from '@/components/common/ScrollReveal'
import { Section } from '@/components/common/Section'
import { activityTracks } from '@/content/activities'

export function ActivitiesSection() {
  return (
    <Section
      id="activities"
      eyebrow="Activities & Races"
      title="Serious seat time plus learning moments"
      description="Championships, coaching days, technical workshops, and motorsport career talks ensure that every member finds the format that accelerates their growth."
    >
      <div className="content-grid.two">
        {activityTracks.map((track, index) => (
          <ScrollReveal key={track.title} delay={index * 0.1}>
            <Card title={track.title} subtitle={track.subtitle} tag={track.tag}>
              <div className={track.resources ? 'card-content' : undefined}>
                <div className="card-details">
                  <ul>
                    {track.highlights.map((highlight) => (
                      <li key={highlight}>{highlight}</li>
                    ))}
                  </ul>
                </div>
                {track.resources ? (
                  <div className="card-resources">
                    {track.resources.map((resource) => (
                      <a
                        key={resource.url}
                        className="resource-card"
                        href={resource.url}
                        target="_blank"
                        rel="noreferrer"
                      >
                        <img src={resource.thumbnail} alt={resource.label} loading="lazy" />
                        <span>{resource.label} →</span>
                      </a>
                    ))}
                  </div>
                ) : null}
              </div>
            </Card>
          </ScrollReveal>
        ))}
      </div>
    </Section>
  )
}
