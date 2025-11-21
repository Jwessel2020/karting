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
  media?: string
  focus: PathwayFocus
  experience: PathwayFocus
}

export const pathwaySteps: PathwayStep[] = [
  {
    id: 'rental',
    stage: 'Phase 01',
    title: 'IE 390cc Race Series · Kartpetania',
    description:
      'Student-run championship using Birel Art 390cc karts. Perfect for fundamentals.',
    readiness: 100,
    media: '/media/pathway-390.jpg',
    focus: {
      title: 'Skill up on',
      points: [
        'Racecraft basics: starts, overtakes, defensive lines',
      ],
    },
    experience: {
      title: 'You will',
      points: [
        'Run timed practice + heat races every month',
        'Receive structured evaluation cards from mentors',
      ],
    },
  },
  {
    id: 'tillotson',
    stage: 'Phase 02',
    title: 'Tillotson T4 Competition · MJ Racing',
    description:
      'Single-make 4-stroke series using lightweight competition chassis, with equal equipment and full pro support.',
    readiness: 50,
    media: '/media/t4-action.jpeg',
    focus: {
      title: 'Skill up on',
      points: [
        'Chassis tuning: tire pressures, caster/camber tweaks, gearing',
        'Race engineering roles: mechanics, spotters, coaches',
      ],
    },
    experience: {
      title: 'You will',
      points: [
        'Race and test frequently in the official Tillotson T4 Series Spain',
        'Build pace, consistency, and results to target Tillotson Nations Cup invitations',
      ],
    },
  },
]
