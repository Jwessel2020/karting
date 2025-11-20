export type EventTag = 'IE' | 'Open Track' | 'Coaching' | 'Workshop' | 'Endurance'

export type ClubEvent = {
  id: string
  date: string
  title: string
  location: string
  description: string
  tags: EventTag[]
  link?: string
}

export const upcomingEvents: ClubEvent[] = [
  {
    id: '2025-11-22-coaching',
    date: '2025-11-22',
    title: 'Kartpetania Fundamentals + Telemetry Lab',
    location: 'Kartpetania · Segovia',
    description:
      'Morning fundamentals for new drivers, afternoon telemetry deep dive with the data studio crew. Bring your GoPro footage if you have it.',
    tags: ['IE', 'Coaching'],
  },
  {
    id: '2025-12-07-t4',
    date: '2025-12-07',
    title: 'Tillotson T4 Setup Night',
    location: 'IE Garage Lab · Madrid',
    description:
      'Workshop on tire management, gearing, and alignment before our last Tillotson T4 test of the year. Mechanics track required.',
    tags: ['IE', 'Workshop'],
  },
  {
    id: '2025-12-14-100lap',
    date: '2025-12-14',
    title: 'Kartpetania 100-Lap Holiday Race',
    location: 'Kartpetania · Segovia',
    description:
      'Track-organized endurance event with mixed grid: IE drivers plus Kartpetania regulars. Perfect for practicing long-run strategy with outside competition.',
    tags: ['Open Track', 'Endurance'],
  },
  {
    id: '2026-01-11-rotax',
    date: '2026-01-11',
    title: 'Rotax Max Test Day w/ Ángel Burgueño',
    location: 'Circuito Ángel Burgueño',
    description:
      'Limited seats for drivers targeting Rotax Max Challenge. Includes pro coaching, data review, and mechanic mentorship rotations.',
    tags: ['IE', 'Coaching'],
  },
]

