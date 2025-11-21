import { Section } from '@/components/common/Section'
import { EventCalendar } from '@/components/features/EventCalendar'
import { ScrollReveal } from '@/components/common/ScrollReveal'

export function CalendarSection() {
  return (
    <Section
      id="calendar"
      eyebrow="Club Calendar"
      title="Next sessions, races, and workshops"
      description="Browse our upcoming schedule. Select a date on the calendar to filter events."
    >
      <ScrollReveal>
        <EventCalendar />
      </ScrollReveal>
    </Section>
  )
}
