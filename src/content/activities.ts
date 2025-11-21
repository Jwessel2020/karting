type ActivityTrack = {
  title: string
  subtitle: string
  tag: string
  highlights: string[]
  resources?: {
    label: string
    url: string
    thumbnail: string
  }[]
}

export const activityTracks: ActivityTrack[] = [
  {
    title: 'Championships & Races',
    subtitle: 'Kartpetania · Tillotson T4',
    tag: 'Competition',
    highlights: [
      'IE 390cc Race Series: semi-competitive sprint + endurance ladder every month.',
      'Tillotson T4 single-make rounds with MJ Racing parity checks.',
      'Endurance blocks (1h · 3h · 12h · 24h) to drill teamwork and pit execution.',
    ],
    resources: [
      {
        label: 'Watch a 390cc Birel race',
        url: 'https://www.youtube.com/watch?v=qc_an9oGfTA&t',
        thumbnail: 'https://img.youtube.com/vi/qc_an9oGfTA/maxresdefault.jpg',
      },
      {
        label: 'Tillotson Nations Cup 2025 highlights',
        url: 'https://www.youtube.com/watch?v=4exsdfdm3cc',
        thumbnail: 'https://img.youtube.com/vi/4exsdfdm3cc/maxresdefault.jpg',
      },
    ],
  },
  {
    title: 'Practice & Coaching Days',
    subtitle: 'Data + onboard reviews',
    tag: 'Training',
    highlights: [
      'Structured sessions for every level with pro coaches and peer mentors.',
      'GoPro + telemetry breakdowns after each stint to set next-step goals.',
      'Dedicated T4 test days for drivers transitioning into competition karting.',
      'Weekly “open track” slots to focus on fundamentals or wet-weather craft.',
    ],
  },
  {
    title: 'Mechanic & Technical Workshops',
    subtitle: 'Setup · Tire Management · Engine Care',
    tag: 'Technical',
    highlights: [
      'Hands-on labs that cover chassis alignment, axle and hub tuning.',
      'Tire management simulations with pressure logging and wear analysis.',
      'Gearing and carburetion clinics led by partner mechanics from Kartpetania.',
      'Troubleshooting drills that prep students for real race weekend roles.',
    ],
  },
  {
    title: 'Motorsport Career Platform',
    subtitle: 'Talks · Team Visits · Internships',
    tag: 'Career',
    highlights: [
      'Guest sessions with team managers, engineers, and pro drivers.',
      'Deep dives on sponsorship decks, race operations, and talent pathways.',
      'Introductions to motorsport data, strategy, and business internships.',
      'Community events to spectate Rotax, X30, and endurance races together.',
    ],
  },
]

