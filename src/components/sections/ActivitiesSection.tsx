import { Card } from '@/components/common/Card'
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
        {activityTracks.map((track) => (
          <Card key={track.title} title={track.title} subtitle={track.subtitle} tag={track.tag}>
            <ul>
              {track.highlights.map((highlight) => (
                <li key={highlight}>{highlight}</li>
              ))}
            </ul>
          </Card>
        ))}
      </div>
    </Section>
  )
}

