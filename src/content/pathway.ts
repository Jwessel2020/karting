type PathwayFocus = {
  title: string
  points: string[]
}

export type PathwayStep = {
  id: string
  stage: string
  title: string
  description: string
  readiness: number
  status?: string
  focus: PathwayFocus
  experience: PathwayFocus
}

export const pathwaySteps: PathwayStep[] = [
  {
    id: 'rental',
    stage: 'Phase 01',
    title: 'IE 390cc Race Series · Kartpetania',
    description:
      'Student-run championship using identical Birel Art 390cc karts. Perfect for fundamentals, consistency, and learning how to race wheel-to-wheel with feedback every stint.',
    readiness: 100,
    focus: {
      title: 'Skill up on',
      points: [
        'Racecraft basics: starts, overtakes, defensive lines',
        'Coach-led onboard reviews with GoPro and Delta timing',
        'Physical prep & stamina for 1-hour endurance formats',
      ],
    },
    experience: {
      title: 'You will',
      points: [
        'Run timed practice + heat races every month',
        'Receive structured evaluation cards from mentors',
        'Take part in pit-stop simulations with the mechanic crew',
      ],
    },
  },
  {
    id: 'tillotson',
    stage: 'Phase 02',
    title: 'Tillotson T4 Competition · MJ Racing',
    description:
      'Single-make 4-stroke championship with equal equipment and pro support. Members graduate here to unlock setup changes, tire strategy, and national-level racecraft.',
    readiness: 50,
    focus: {
      title: 'Skill up on',
      points: [
        'Chassis tuning: tire pressures, caster/camber tweaks, gearing',
        'Pit data capture using Alfano/MyChron plus Notion debriefs',
        'Race engineering roles: spotters, strategy, fueling windows',
      ],
    },
    experience: {
      title: 'You will',
      points: [
        'Access a dedicated T4 race page with MJ Racing support',
        'Share telemetry in post-session roundtables with coaches',
        'Test weekly to prep for Tillotson Nations Cup invitations',
      ],
    },
  },
  {
    id: 'rotax',
    stage: 'Phase 03',
    title: 'Rotax Max Junior/Senior Sprints · Ángel Burgueño',
    description:
      'Coming soon: high-performance 2-stroke program that bridges IE talent into national championships, with limited seats plus data, coaching, and mechanical apprenticeships.',
    readiness: 0,
    status: 'Coming soon',
    focus: {
      title: 'Skill up on',
      points: [
        'Advanced data overlays, throttle/brake trace correlation',
        'Engine maintenance workflows alongside race mechanics',
        'Pro-level coaching mindset: mental models, debrief discipline',
      ],
    },
    experience: {
      title: 'You will',
      points: [
        'Train at Ángel Burgueño with Rotax race teams',
        'Shadow coaches to learn briefing structures',
        'Represent IE at Rotax Max Challenge + endurance invitations',
      ],
    },
  },
]

