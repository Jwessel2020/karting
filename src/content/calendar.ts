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
    id: '2025-12-14-100lap',
    date: '2025-12-14',
    title: 'Kartpetania 100-Lap Holiday Race',
    location: 'Kartpetania · Segovia',
    description:
      'Track-organized endurance event with mixed grid: IE drivers plus Kartpetania regulars. Perfect for practicing long-run strategy with outside competition.',
    tags: ['Open Track', 'Endurance'],
  },
]
