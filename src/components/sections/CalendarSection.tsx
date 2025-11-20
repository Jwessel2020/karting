import { Section } from '@/components/common/Section'
import { Tag } from '@/components/common/Tag'
import { upcomingEvents } from '@/content/calendar'

const formatDate = (iso: string) => {
  const date = new Date(iso)
  return date.toLocaleDateString(undefined, {
    month: 'short',
    day: 'numeric',
  })
}

export function CalendarSection() {
  return (
    <Section
      id="calendar"
      eyebrow="Club Calendar"
      title="Next sessions, races, and workshops"
      description="Save the dates below. Events marked Open Track are organized by Kartpetania and bring outside drivers, so secure your seat early."
      align="center"
    >
      <div className="calendar">
        {upcomingEvents.map((event) => (
          <article key={event.id} className="calendar-card">
            <div className="calendar-date">
              <span>{formatDate(event.date)}</span>
              <div>{new Date(event.date).getFullYear()}</div>
            </div>
            <div className="calendar-body">
              <div className="card-meta">
                {event.tags.map((tag) => (
                  <Tag key={tag} label={tag} />
                ))}
              </div>
              <h3>{event.title}</h3>
              <p className="calendar-location">{event.location}</p>
              <p>{event.description}</p>
              {event.link ? (
                <a
                  className="secondary-button"
                  href={event.link}
                  target="_blank"
                  rel="noreferrer"
                >
                  Details
                </a>
              ) : null}
            </div>
          </article>
        ))}
      </div>
    </Section>
  )
}

